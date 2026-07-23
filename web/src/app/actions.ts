"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { sendOwnerOrderEmail } from "@/lib/notify";
import { SHIPPING_COST, type DeliveryType, type PaymentMethod } from "@/lib/types";

export type PlaceOrderInput = {
	items: {
		id: string;
		qty: number;
		customText?: string | null;
		customImageUrl?: string | null;
	}[];
	name: string;
	phone: string;
	deliveryType: DeliveryType;
	address: string;
	payment: PaymentMethod;
	couponCode?: string | null;
};

export type PlaceOrderResult =
	| { ok: true; orderNumber: string }
	| { ok: false; error: string };

export type CouponResult =
	| { ok: true; code: string; percent: number }
	| { ok: false; error: string };

// Busca un cupón válido: campaña activa, código igual (sin distinguir mayúsculas) y no vencida.
async function findValidCoupon(code: string): Promise<{ code: string; percent: number } | null> {
	const trimmed = code.trim();
	if (!trimmed) return null;
	const supabase = createAdminClient();
	const { data } = await supabase
		.from("campaigns")
		.select("discount_code, discount_percent, ends_at")
		.eq("active", true)
		.ilike("discount_code", trimmed)
		.gt("ends_at", new Date().toISOString())
		.limit(1)
		.maybeSingle();
	if (!data?.discount_code) return null;
	return { code: data.discount_code, percent: data.discount_percent };
}

// Valida un código de descuento desde el checkout.
export async function validateCoupon(code: string): Promise<CouponResult> {
	const coupon = await findValidCoupon(code);
	if (!coupon) return { ok: false, error: "Código inválido o vencido." };
	return { ok: true, ...coupon };
}

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
	const { items, name, phone, deliveryType, payment } = input;

	// Validación de servidor (no confiar en el cliente)
	if (!name.trim() || !phone.trim()) return { ok: false, error: "Faltan datos de contacto." };
	if (!items.length) return { ok: false, error: "El carrito está vacío." };
	if (payment === "contraentrega" && deliveryType !== "lima")
		return { ok: false, error: "Contraentrega solo disponible para delivery en Lima." };
	const address = deliveryType === "recojo" ? null : input.address.trim();
	if (deliveryType !== "recojo" && !address)
		return { ok: false, error: "Falta la dirección / agencia de envío." };

	const supabase = createAdminClient();

	// Recalcular precios desde la BD (el cliente no fija montos)
	const ids = items.map((i) => i.id);
	const { data: products, error: prodErr } = await supabase
		.from("products")
		.select("id, name, price, stock, active")
		.in("id", ids);
	if (prodErr) return { ok: false, error: "No se pudo validar el catálogo." };

	const byId = new Map(products?.map((p) => [p.id, p]));
	let subtotal = 0;
	const orderItems: {
		product_id: string;
		product_name: string;
		unit_price: number;
		qty: number;
		line_total: number;
		custom_text: string | null;
		custom_image_url: string | null;
	}[] = [];

	// Suma la cantidad total por producto para validar/descontar stock correctamente
	const qtyByProduct = new Map<string, number>();
	for (const it of items) qtyByProduct.set(it.id, (qtyByProduct.get(it.id) || 0) + it.qty);
	for (const [pid, totalQty] of qtyByProduct) {
		const p = byId.get(pid);
		if (!p || !p.active) return { ok: false, error: `Un producto ya no está disponible.` };
		if (p.stock < totalQty) return { ok: false, error: `Stock insuficiente para "${p.name}".` };
	}

	for (const it of items) {
		const p = byId.get(it.id)!;
		if (it.qty < 1) continue;
		const lineTotal = Number(p.price) * it.qty;
		subtotal += lineTotal;
		orderItems.push({
			product_id: p.id,
			product_name: p.name,
			unit_price: Number(p.price),
			qty: it.qty,
			line_total: lineTotal,
			custom_text: it.customText?.trim() || null,
			custom_image_url: it.customImageUrl || null,
		});
	}

	// Cupón: se re-valida en servidor; si venció entre "aplicar" y "confirmar", se avisa.
	let discount = 0;
	let discountCode: string | null = null;
	if (input.couponCode?.trim()) {
		const coupon = await findValidCoupon(input.couponCode);
		if (!coupon) return { ok: false, error: "El código de descuento ya no es válido." };
		discount = Math.round(subtotal * (coupon.percent / 100) * 100) / 100;
		discountCode = coupon.code;
	}

	const shipping = SHIPPING_COST[deliveryType];
	const total = subtotal - discount + shipping;

	// Si el cliente tiene sesión, ligamos el pedido a su cuenta (NULL si es invitado).
	let userId: string | null = null;
	try {
		const authClient = await createClient();
		const {
			data: { user },
		} = await authClient.auth.getUser();
		userId = user?.id ?? null;
	} catch {
		userId = null;
	}

	// Crear el pedido (order_number lo asigna el trigger AXL-####)
	const { data: order, error: orderErr } = await supabase
		.from("orders")
		.insert({
			user_id: userId,
			customer_name: name.trim(),
			phone: phone.trim(),
			delivery_type: deliveryType,
			address,
			payment_method: payment,
			subtotal,
			discount,
			discount_code: discountCode,
			shipping,
			total,
		})
		.select("id, order_number")
		.single();
	if (orderErr || !order) return { ok: false, error: "No se pudo crear el pedido." };

	// Insertar items
	const { error: itemsErr } = await supabase
		.from("order_items")
		.insert(orderItems.map((oi) => ({ ...oi, order_id: order.id })));
	if (itemsErr) return { ok: false, error: "No se pudieron guardar los productos del pedido." };

	// Descontar stock por producto (best-effort; TODO: mover a una función RPC atómica)
	for (const [pid, totalQty] of qtyByProduct) {
		const p = byId.get(pid)!;
		await supabase
			.from("products")
			.update({ stock: p.stock - totalQty })
			.eq("id", pid);
	}

	// Aviso al dueño por email (best-effort; se omite si Resend no está configurado)
	await sendOwnerOrderEmail({
		orderNumber: order.order_number,
		customerName: name.trim(),
		phone: phone.trim(),
		deliveryType,
		address,
		paymentMethod: payment,
		items: orderItems.map((oi) => ({
			product_name: oi.product_name,
			qty: oi.qty,
			line_total: oi.line_total,
		})),
		subtotal,
		discount,
		discountCode,
		shipping,
		total,
	});

	return { ok: true, orderNumber: order.order_number };
}

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

// Sube la foto de personalización del cliente al bucket customer-uploads.
export async function uploadCustomImage(formData: FormData): Promise<UploadResult> {
	const file = formData.get("file") as File | null;
	if (!file || file.size === 0) return { ok: false, error: "No se recibió la imagen." };
	if (!file.type.startsWith("image/")) return { ok: false, error: "El archivo debe ser una imagen." };
	if (file.size > 5 * 1024 * 1024) return { ok: false, error: "La imagen supera 5MB." };

	const supabase = createAdminClient();
	const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
	const path = `${crypto.randomUUID()}.${ext}`;
	const bytes = new Uint8Array(await file.arrayBuffer());
	const { error } = await supabase.storage
		.from("customer-uploads")
		.upload(path, bytes, { contentType: file.type || "image/jpeg", upsert: true });
	if (error) return { ok: false, error: "No se pudo subir la imagen." };

	const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/customer-uploads/${path}`;
	return { ok: true, url };
}

export type SubmitLeadResult = { ok: true } | { ok: false; error: string };

// Guarda un lead de la landing de campaña.
export async function submitLead(input: {
	name: string;
	whatsapp: string;
	campaignSlug?: string | null;
}): Promise<SubmitLeadResult> {
	const name = input.name.trim();
	const whatsapp = input.whatsapp.trim();
	if (!name) return { ok: false, error: "Ingresa tu nombre." };
	if (whatsapp.length < 6) return { ok: false, error: "Ingresa un WhatsApp válido." };

	const supabase = createAdminClient();
	const { error } = await supabase.from("leads").insert({
		name,
		whatsapp,
		campaign_slug: input.campaignSlug ?? null,
	});
	if (error) return { ok: false, error: "No se pudo registrar. Intenta de nuevo." };
	return { ok: true };
}
