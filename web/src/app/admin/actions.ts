"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { OrderStatus } from "@/lib/types";

// Todas las mutaciones usan el cliente de servidor con la sesión del staff:
// las políticas RLS (is_staff()) garantizan que solo el staff pueda escribir.

const BUCKET = "product-images";

// Verifica que quien llama sea staff (para acciones que usan service role).
async function requireStaff(): Promise<boolean> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return false;
	const { data } = await supabase
		.from("staff")
		.select("user_id")
		.eq("user_id", user.id)
		.maybeSingle();
	return !!data;
}

function slugify(text: string): string {
	return text
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "") // quita acentos
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

export async function changeOrderStatus(orderId: string, status: OrderStatus) {
	const supabase = await createClient();
	const { error } = await supabase.from("orders").update({ status }).eq("id", orderId);
	if (error) return { ok: false, error: error.message };
	revalidatePath("/admin/pedidos");
	revalidatePath("/admin");
	return { ok: true };
}

export async function toggleProductActive(productId: string, active: boolean) {
	const supabase = await createClient();
	const { error } = await supabase.from("products").update({ active }).eq("id", productId);
	if (error) return { ok: false, error: error.message };
	revalidatePath("/admin/productos");
	return { ok: true };
}

export async function setStock(productId: string, stock: number) {
	const supabase = await createClient();
	const safe = Math.max(0, Math.floor(stock));
	const { error } = await supabase.from("products").update({ stock: safe }).eq("id", productId);
	if (error) return { ok: false, error: error.message };
	revalidatePath("/admin/inventario");
	revalidatePath("/admin/productos");
	return { ok: true, stock: safe };
}

// Crear o editar un producto (con subida opcional de imagen). Solo staff.
export async function saveProduct(formData: FormData) {
	if (!(await requireStaff())) return { ok: false, error: "No autorizado." };
	const admin = createAdminClient();

	const id = (formData.get("id") as string) || null;
	const name = ((formData.get("name") as string) || "").trim();
	const category_id = (formData.get("category_id") as string) || "";
	const price = Number(formData.get("price"));
	const stock = parseInt((formData.get("stock") as string) || "0", 10);
	const description = ((formData.get("description") as string) || "").trim();
	const tag = ((formData.get("tag") as string) || "").trim() || null;
	const active = formData.get("active") === "on";
	const featured = formData.get("featured") === "on";
	const customizable = formData.get("customizable") === "on";
	const file = formData.get("image") as File | null;

	if (!name) return { ok: false, error: "Falta el nombre." };
	if (!category_id) return { ok: false, error: "Elige una categoría." };
	if (!Number.isFinite(price) || price < 0) return { ok: false, error: "Precio inválido." };
	if (!Number.isFinite(stock) || stock < 0) return { ok: false, error: "Stock inválido." };

	// Imagen: si suben una nueva, la subimos; si no, conservamos la actual.
	let image_url = (formData.get("current_image_url") as string) || null;
	if (file && file.size > 0) {
		if (file.size > 5 * 1024 * 1024) return { ok: false, error: "La imagen supera 5MB." };
		const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
		const path = `custom/${crypto.randomUUID()}.${ext}`;
		const bytes = new Uint8Array(await file.arrayBuffer());
		const { error: upErr } = await admin.storage
			.from(BUCKET)
			.upload(path, bytes, { contentType: file.type || "image/jpeg", upsert: true });
		if (upErr) return { ok: false, error: "No se pudo subir la imagen." };
		image_url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
	}

	const row = { name, category_id, price, stock, description, tag, active, featured, customizable, image_url };

	if (id) {
		const { error } = await admin.from("products").update(row).eq("id", id);
		if (error) return { ok: false, error: error.message };
	} else {
		// Genera un slug único a partir del nombre
		const base = slugify(name) || "producto";
		let slug = base;
		for (let n = 2; ; n++) {
			const { data: exists } = await admin
				.from("products")
				.select("id")
				.eq("slug", slug)
				.maybeSingle();
			if (!exists) break;
			slug = `${base}-${n}`;
		}
		const { error } = await admin.from("products").insert({ ...row, slug });
		if (error) return { ok: false, error: error.message };
	}

	revalidatePath("/admin/productos");
	revalidatePath("/admin/inventario");
	revalidatePath("/");
	return { ok: true };
}

// Eliminar un producto. Si tiene pedidos asociados, sugiere desactivarlo. Solo staff.
export async function deleteProduct(id: string) {
	if (!(await requireStaff())) return { ok: false, error: "No autorizado." };
	const admin = createAdminClient();

	const { count } = await admin
		.from("order_items")
		.select("*", { count: "exact", head: true })
		.eq("product_id", id);
	if (count && count > 0)
		return {
			ok: false,
			error: "Este producto tiene pedidos asociados. Mejor desactívalo en vez de borrarlo.",
		};

	const { error } = await admin.from("products").delete().eq("id", id);
	if (error) return { ok: false, error: error.message };
	revalidatePath("/admin/productos");
	revalidatePath("/admin/inventario");
	revalidatePath("/");
	return { ok: true };
}

// Lee los items (con personalización) de un pedido. Solo staff (RLS).
export async function getOrderItems(orderId: string) {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from("order_items")
		.select("*")
		.eq("order_id", orderId);
	if (error) return { ok: false as const, error: error.message, items: [] };
	return { ok: true as const, items: data ?? [] };
}

export async function signOut() {
	const supabase = await createClient();
	await supabase.auth.signOut();
	redirect("/login");
}
