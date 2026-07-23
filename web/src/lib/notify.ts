import type { DeliveryType, PaymentMethod } from "./types";

export type OrderNotification = {
	orderNumber: string;
	customerName: string;
	phone: string;
	deliveryType: DeliveryType;
	address: string | null;
	paymentMethod: PaymentMethod;
	items: { product_name: string; qty: number; line_total: number }[];
	subtotal: number;
	discount?: number;
	discountCode?: string | null;
	shipping: number;
	total: number;
};

const DELIVERY_LABEL: Record<DeliveryType, string> = {
	lima: "Delivery en Lima",
	provincia: "Envío a provincia",
	recojo: "Recojo en tienda",
};
const PAYMENT_LABEL: Record<PaymentMethod, string> = {
	yape: "Yape / Plin",
	tarjeta: "Tarjeta",
	contraentrega: "Contraentrega",
};

const pen = (n: number) => `S/ ${n.toFixed(2)}`;

// Envía un email al dueño por cada pedido, usando Resend (vía fetch, sin SDK).
// Es GRACEFUL: si no está configurado (sin RESEND_API_KEY / ORDER_NOTIFY_EMAIL),
// simplemente no hace nada — nunca rompe la creación del pedido.
export async function sendOwnerOrderEmail(o: OrderNotification): Promise<void> {
	const apiKey = process.env.RESEND_API_KEY;
	const to = process.env.ORDER_NOTIFY_EMAIL;
	if (!apiKey || !to) return;
	const from = process.env.ORDER_FROM_EMAIL || "Axlsorios <onboarding@resend.dev>";

	const rows = o.items
		.map(
			(i) =>
				`<tr><td style="padding:4px 8px">${i.qty}×</td><td style="padding:4px 8px">${i.product_name}</td><td style="padding:4px 8px;text-align:right">${pen(i.line_total)}</td></tr>`,
		)
		.join("");

	const html = `
		<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#2E2A2E">
			<h2 style="color:#D9636B">Nuevo pedido ${o.orderNumber}</h2>
			<p><b>Cliente:</b> ${o.customerName}<br/>
			<b>WhatsApp:</b> ${o.phone}<br/>
			<b>Entrega:</b> ${DELIVERY_LABEL[o.deliveryType]}${o.address ? ` — ${o.address}` : ""}<br/>
			<b>Pago:</b> ${PAYMENT_LABEL[o.paymentMethod]}</p>
			<table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
			<hr/>
			<p style="text-align:right">
				Subtotal: ${pen(o.subtotal)}<br/>
				${o.discount && o.discount > 0 ? `Descuento (${o.discountCode ?? "cupón"}): -${pen(o.discount)}<br/>` : ""}
				Envío: ${o.shipping === 0 ? "Gratis" : pen(o.shipping)}<br/>
				<b style="font-size:16px">Total: ${pen(o.total)}</b>
			</p>
		</div>`;

	try {
		await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				from,
				to,
				subject: `🛍 Nuevo pedido ${o.orderNumber} — ${pen(o.total)}`,
				html,
			}),
		});
	} catch {
		// El aviso es best-effort: si falla, el pedido igual quedó guardado.
	}
}
