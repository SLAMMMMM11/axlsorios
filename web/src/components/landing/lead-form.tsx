"use client";

import { useState } from "react";
import { submitLead } from "@/app/actions";

export function LeadForm({ campaignSlug }: { campaignSlug?: string | null }) {
	const [name, setName] = useState("");
	const [phone, setPhone] = useState("");
	const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
	const [submitting, setSubmitting] = useState(false);
	const [sentPhone, setSentPhone] = useState<string | null>(null);
	const [serverError, setServerError] = useState<string | null>(null);

	const submit = async () => {
		const e: { name?: string; phone?: string } = {};
		if (!name.trim()) e.name = "Ingresa tu nombre.";
		if (phone.trim().length < 6) e.phone = "Ingresa un WhatsApp válido.";
		setErrors(e);
		if (Object.keys(e).length) return;

		setSubmitting(true);
		setServerError(null);
		const res = await submitLead({ name, whatsapp: phone, campaignSlug });
		setSubmitting(false);
		if (res.ok) setSentPhone(phone.trim());
		else setServerError(res.error);
	};

	if (sentPhone) {
		return (
			<div className="rounded-2xl bg-[#E4EFE0] px-6 py-6 font-bold text-[#3E7A3C]">
				¡Listo! Te escribiremos a {sentPhone} en breve con tu código y catálogo. 🎉
			</div>
		);
	}

	const inputCls = (bad?: string) =>
		`w-full rounded-xl border px-4 py-3.5 text-[15px] outline-none transition-colors ${
			bad ? "border-coral bg-coral-tint/40" : "border-border bg-white focus:border-coral"
		}`;

	return (
		<div className="flex flex-col gap-3.5 text-left">
			<div>
				<input
					value={name}
					onChange={(e) => {
						setName(e.target.value);
						setErrors((x) => ({ ...x, name: undefined }));
					}}
					placeholder="Tu nombre"
					className={inputCls(errors.name)}
				/>
				{errors.name && <span className="text-xs text-coral">{errors.name}</span>}
			</div>
			<div>
				<input
					value={phone}
					onChange={(e) => {
						setPhone(e.target.value);
						setErrors((x) => ({ ...x, phone: undefined }));
					}}
					placeholder="WhatsApp (ej. 987654321)"
					inputMode="tel"
					className={inputCls(errors.phone)}
				/>
				{errors.phone && <span className="text-xs text-coral">{errors.phone}</span>}
			</div>
			{serverError && <span className="text-sm text-coral">{serverError}</span>}
			<button
				onClick={submit}
				disabled={submitting}
				className="rounded-xl bg-coral py-4 font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark disabled:opacity-60"
			>
				{submitting ? "Enviando…" : "Quiero mi descuento"}
			</button>
		</div>
	);
}
