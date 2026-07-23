"use client";

import { useEffect, useState } from "react";
import { useStore } from "./store-provider";
import { placeOrder, validateCoupon } from "@/app/actions";
import type { CheckoutDefaults } from "@/lib/account";
import {
	SHIPPING_COST,
	formatPEN,
	type DeliveryType,
	type PaymentMethod,
} from "@/lib/types";

type Form = {
	name: string;
	phone: string;
	deliveryType: DeliveryType;
	address: string;
	payment: PaymentMethod;
};

const EMPTY: Form = {
	name: "",
	phone: "",
	deliveryType: "lima",
	address: "",
	payment: "yape",
};

// Estado inicial del formulario, pre-llenado con los datos guardados del cliente
// (perfil + dirección predeterminada) si tiene sesión.
function initialForm(defaults: CheckoutDefaults | null): Form {
	if (!defaults) return EMPTY;
	return {
		...EMPTY,
		name: defaults.name || "",
		phone: defaults.phone || "",
		deliveryType: defaults.deliveryType,
		address: defaults.address || "",
	};
}

const PAYMENT_INSTRUCTIONS: Record<PaymentMethod, string> = {
	yape: "Te escribiremos por WhatsApp con el número de Yape/Plin para completar el pago.",
	tarjeta: "Te enviaremos un link de pago seguro por WhatsApp.",
	contraentrega: "Paga en efectivo al recibir tu pedido en Lima.",
};

// Número de WhatsApp del negocio (solo dígitos, con código de país). Configurable por env.
const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || "51999999999";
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

export function CheckoutModal() {
	const { checkoutOpen, closeCheckout, cartLines, subtotal, clearCart, checkoutDefaults } = useStore();
	const [form, setForm] = useState<Form>(() => initialForm(checkoutDefaults));
	const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
	const [submitting, setSubmitting] = useState(false);
	const [orderNumber, setOrderNumber] = useState<string | null>(null);
	const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
	const [serverError, setServerError] = useState<string | null>(null);
	// Cupón de descuento
	const [couponInput, setCouponInput] = useState("");
	const [coupon, setCoupon] = useState<{ code: string; percent: number } | null>(null);
	const [couponError, setCouponError] = useState<string | null>(null);
	const [checkingCoupon, setCheckingCoupon] = useState(false);

	// Al abrir el checkout, rellena los campos vacíos con los datos guardados del
	// cliente (cubre el caso de haber iniciado sesión después de montar el modal).
	// No pisa lo que el usuario ya haya escrito.
	useEffect(() => {
		if (!checkoutOpen || !checkoutDefaults) return;
		setForm((f) => ({
			...f,
			name: f.name || checkoutDefaults.name || "",
			phone: f.phone || checkoutDefaults.phone || "",
			address: f.address || checkoutDefaults.address || "",
		}));
	}, [checkoutOpen, checkoutDefaults]);

	// Contraentrega solo en Lima: si cambia a provincia/recojo, resetea a yape
	useEffect(() => {
		if (form.deliveryType !== "lima" && form.payment === "contraentrega") {
			setForm((f) => ({ ...f, payment: "yape" }));
		}
	}, [form.deliveryType, form.payment]);

	if (!checkoutOpen) return null;

	const shipping = SHIPPING_COST[form.deliveryType];
	const discount = coupon ? Math.round(subtotal * (coupon.percent / 100) * 100) / 100 : 0;
	const total = subtotal - discount + shipping;

	const applyCoupon = async () => {
		if (!couponInput.trim()) return;
		setCheckingCoupon(true);
		setCouponError(null);
		const res = await validateCoupon(couponInput);
		setCheckingCoupon(false);
		if (res.ok) {
			setCoupon({ code: res.code, percent: res.percent });
			setCouponInput("");
		} else {
			setCouponError(res.error);
		}
	};

	const update = (field: keyof Form, value: string) => {
		setForm((f) => ({ ...f, [field]: value }));
		setErrors((e) => ({ ...e, [field]: undefined }));
	};

	const validate = () => {
		const e: Partial<Record<keyof Form, string>> = {};
		if (!form.name.trim()) e.name = "Ingresa tu nombre";
		if (!form.phone.trim()) e.phone = "Ingresa tu teléfono";
		if (form.deliveryType !== "recojo" && !form.address.trim())
			e.address = form.deliveryType === "lima" ? "Ingresa tu dirección" : "Ingresa la agencia y ciudad";
		setErrors(e);
		return Object.keys(e).length === 0;
	};

	const submit = async () => {
		if (!validate()) return;
		setSubmitting(true);
		setServerError(null);
		const res = await placeOrder({
			items: cartLines.map((l) => ({
				id: l.product.id,
				qty: l.qty,
				customText: l.customText,
				customImageUrl: l.customImageUrl,
			})),
			name: form.name,
			phone: form.phone,
			deliveryType: form.deliveryType,
			address: form.address,
			payment: form.payment,
			couponCode: coupon?.code ?? null,
		});
		setSubmitting(false);
		if (res.ok) {
			// Arma el mensaje de WhatsApp ANTES de vaciar el carrito
			const lines = cartLines
				.map((l) => {
					let s = `• ${l.qty}× ${l.product.name} — ${formatPEN(l.lineTotal)}`;
					if (l.customText) s += `\n   ✏️ "${l.customText}"`;
					if (l.customImageUrl) s += `\n   📷 Foto: ${l.customImageUrl}`;
					return s;
				})
				.join("\n");
			const entrega =
				form.deliveryType === "recojo"
					? DELIVERY_LABEL.recojo
					: `${DELIVERY_LABEL[form.deliveryType]} — ${form.address}`;
			const msg =
				`¡Hola! Quiero coordinar mi pedido *${res.orderNumber}*:\n\n${lines}\n\n` +
				`Subtotal: ${formatPEN(subtotal)}\n` +
				(discount > 0 && coupon
					? `Descuento (${coupon.code}): -${formatPEN(discount)}\n`
					: "") +
				`Envío: ${shipping === 0 ? "Gratis" : formatPEN(shipping)}\n` +
				`*Total: ${formatPEN(total)}*\n\n` +
				`Nombre: ${form.name}\nEntrega: ${entrega}\nPago: ${PAYMENT_LABEL[form.payment]}`;
			setWhatsappUrl(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`);
			setOrderNumber(res.orderNumber);
			clearCart();
		} else {
			setServerError(res.error);
		}
	};

	const close = () => {
		setForm(initialForm(checkoutDefaults));
		setErrors({});
		setOrderNumber(null);
		setWhatsappUrl(null);
		setServerError(null);
		setCouponInput("");
		setCoupon(null);
		setCouponError(null);
		closeCheckout();
	};

	const inputCls = (field: keyof Form) =>
		`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors ${
			errors[field] ? "border-coral bg-coral-tint/40" : "border-border bg-white focus:border-coral"
		}`;

	return (
		<div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(36,31,35,0.55)] p-4 backdrop-blur-[3px]">
			<div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-cream p-6 shadow-2xl [animation:modalIn_0.35s_cubic-bezier(0.22,1,0.36,1)]">
				{orderNumber ? (
					<div className="py-6 text-center">
						<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E4EFE0] text-3xl">
							✓
						</div>
						<h3 className="font-display text-2xl font-bold text-ink">¡Pedido recibido!</h3>
						<p className="mt-2 text-muted">
							Tu número de pedido es{" "}
							<span className="font-extrabold text-coral">{orderNumber}</span>
						</p>
						<p className="mx-auto mt-4 max-w-sm text-sm text-muted">
							{PAYMENT_INSTRUCTIONS[form.payment]}
						</p>
						<p className="mx-auto mt-4 max-w-sm text-sm font-semibold text-ink">
							Envíanos tu pedido por WhatsApp para coordinar el pago y la entrega:
						</p>
						<div className="mt-4 flex flex-col items-center gap-3">
							{whatsappUrl && (
								<a
									href={whatsappUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 font-extrabold text-white shadow-lg transition-transform hover:-translate-y-0.5"
								>
									<span className="text-lg">📲</span> Coordinar por WhatsApp
								</a>
							)}
							<button
								onClick={close}
								className="text-sm font-bold text-muted hover:text-coral"
							>
								Seguir comprando
							</button>
						</div>
					</div>
				) : (
					<>
						<div className="mb-5 flex items-center justify-between">
							<h3 className="font-display text-2xl font-bold text-ink">Finalizar pedido</h3>
							<button onClick={close} className="text-2xl text-muted hover:text-ink">
								×
							</button>
						</div>

						<div className="space-y-4">
							{checkoutDefaults && (
								<p className="rounded-xl bg-[#E4EFE0] px-4 py-2.5 text-xs font-semibold text-[#3E7A3C]">
									✨ Rellenamos tus datos guardados. Puedes editarlos antes de confirmar.
								</p>
							)}
							<div>
								<label className="mb-1 block text-sm font-bold text-ink">Nombre completo</label>
								<input
									value={form.name}
									onChange={(e) => update("name", e.target.value)}
									className={inputCls("name")}
									placeholder="Tu nombre"
								/>
								{errors.name && <p className="mt-1 text-xs text-coral">{errors.name}</p>}
							</div>

							<div>
								<label className="mb-1 block text-sm font-bold text-ink">Teléfono / WhatsApp</label>
								<input
									value={form.phone}
									onChange={(e) => update("phone", e.target.value)}
									className={inputCls("phone")}
									placeholder="999 999 999"
									inputMode="tel"
								/>
								{errors.phone && <p className="mt-1 text-xs text-coral">{errors.phone}</p>}
							</div>

							<div>
								<label className="mb-2 block text-sm font-bold text-ink">Tipo de entrega</label>
								<div className="space-y-2">
									{(
										[
											{ v: "lima", label: "Delivery en Lima", cost: "S/ 10" },
											{ v: "provincia", label: "Envío a provincia (Olva / Shalom)", cost: "S/ 15" },
											{ v: "recojo", label: "Recojo en tienda", cost: "Gratis" },
										] as const
									).map((o) => (
										<label
											key={o.v}
											className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm ${
												form.deliveryType === o.v ? "border-coral bg-coral-tint/40" : "border-border bg-white"
											}`}
										>
											<span className="flex items-center gap-2">
												<input
													type="radio"
													name="delivery"
													checked={form.deliveryType === o.v}
													onChange={() => update("deliveryType", o.v)}
													className="accent-coral"
												/>
												{o.label}
											</span>
											<span className="font-bold text-muted">{o.cost}</span>
										</label>
									))}
								</div>
							</div>

							<div>
								<label
									className={`mb-1 block text-sm font-bold ${
										form.deliveryType === "recojo" ? "text-muted/50" : "text-ink"
									}`}
								>
									{form.deliveryType === "provincia" ? "Agencia y ciudad" : "Dirección"}
								</label>
								<input
									value={form.deliveryType === "recojo" ? "" : form.address}
									onChange={(e) => update("address", e.target.value)}
									disabled={form.deliveryType === "recojo"}
									className={
										form.deliveryType === "recojo"
											? "w-full cursor-not-allowed rounded-xl border border-border bg-black/[0.03] px-4 py-3 text-sm text-muted/50"
											: inputCls("address")
									}
									placeholder={
										form.deliveryType === "recojo"
											? "No aplica para recojo en tienda"
											: form.deliveryType === "lima"
											? "Av. ..., distrito"
											: "Agencia Olva/Shalom, ciudad"
									}
								/>
								{form.deliveryType !== "recojo" && errors.address && (
									<p className="mt-1 text-xs text-coral">{errors.address}</p>
								)}
							</div>

							<div>
								<label className="mb-2 block text-sm font-bold text-ink">Método de pago</label>
								<div className="space-y-2">
									{(
										[
											{ v: "yape", label: "Yape / Plin", disabled: false },
											{ v: "tarjeta", label: "Tarjeta (link de pago)", disabled: false },
											{ v: "contraentrega", label: "Contraentrega (solo Lima)", disabled: form.deliveryType !== "lima" },
										] as const
									).map((o) => (
										<label
											key={o.v}
											className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
												o.disabled
													? "cursor-not-allowed border-border bg-black/[0.03] text-muted/50"
													: form.payment === o.v
													? "border-coral bg-coral-tint/40"
													: "border-border bg-white"
											}`}
										>
											<input
												type="radio"
												name="payment"
												disabled={o.disabled}
												checked={form.payment === o.v}
												onChange={() => update("payment", o.v)}
												className="accent-coral"
											/>
											{o.label}
										</label>
									))}
								</div>
							</div>

							{/* Cupón de descuento */}
							<div>
								<label className="mb-1 block text-sm font-bold text-ink">
									Código de descuento (opcional)
								</label>
								{coupon ? (
									<div className="flex items-center justify-between rounded-xl bg-[#E4EFE0] px-4 py-3 text-sm">
										<span className="font-bold text-[#3E7A3C]">
											✓ {coupon.code} — {coupon.percent}% aplicado
										</span>
										<button
											type="button"
											onClick={() => setCoupon(null)}
											className="text-xs font-bold text-muted hover:text-coral"
										>
											Quitar
										</button>
									</div>
								) : (
									<div className="flex gap-2">
										<input
											value={couponInput}
											onChange={(e) => {
												setCouponInput(e.target.value.toUpperCase());
												setCouponError(null);
											}}
											placeholder="Ej. AMIGOS20"
											className="flex-1 rounded-xl border border-border bg-white px-4 py-3 text-sm uppercase outline-none focus:border-coral"
										/>
										<button
											type="button"
											onClick={applyCoupon}
											disabled={checkingCoupon || !couponInput.trim()}
											className="rounded-xl border border-coral px-4 py-3 text-sm font-bold text-coral transition-colors hover:bg-coral hover:text-white disabled:opacity-50"
										>
											{checkingCoupon ? "…" : "Aplicar"}
										</button>
									</div>
								)}
								{couponError && <p className="mt-1 text-xs text-coral">{couponError}</p>}
							</div>

							<div className="rounded-xl bg-white p-4 text-sm">
								<div className="flex justify-between text-muted">
									<span>Subtotal</span>
									<span>{formatPEN(subtotal)}</span>
								</div>
								{discount > 0 && coupon && (
									<div className="flex justify-between font-bold text-[#3E7A3C]">
										<span>Descuento ({coupon.code})</span>
										<span>-{formatPEN(discount)}</span>
									</div>
								)}
								<div className="flex justify-between text-muted">
									<span>Envío</span>
									<span>{shipping === 0 ? "Gratis" : formatPEN(shipping)}</span>
								</div>
								<div className="mt-2 flex justify-between border-t border-border pt-2 text-base font-extrabold text-ink">
									<span>Total</span>
									<span>{formatPEN(total)}</span>
								</div>
							</div>

							{serverError && (
								<p className="rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-dark">{serverError}</p>
							)}

							<button
								onClick={submit}
								disabled={submitting}
								className="w-full rounded-xl bg-coral py-3.5 font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:bg-coral-dark disabled:opacity-60"
							>
								{submitting ? "Procesando…" : "Confirmar pedido"}
							</button>
						</div>
					</>
				)}
			</div>
		</div>
	);
}
