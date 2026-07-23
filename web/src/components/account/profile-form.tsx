"use client";

import { useState } from "react";
import { updateProfile } from "@/app/mi-cuenta/actions";

export function ProfileForm({ fullName, phone }: { fullName: string; phone: string }) {
	const [name, setName] = useState(fullName);
	const [tel, setTel] = useState(phone);
	const [saving, setSaving] = useState(false);
	const [msg, setMsg] = useState<string | null>(null);
	const [err, setErr] = useState<string | null>(null);

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSaving(true);
		setMsg(null);
		setErr(null);
		const res = await updateProfile({ fullName: name, phone: tel });
		setSaving(false);
		if (res.ok) setMsg("Datos guardados.");
		else setErr(res.error);
	};

	return (
		<form onSubmit={submit} className="max-w-md space-y-4">
			<div>
				<label className="mb-1 block text-sm font-bold text-ink">Nombre</label>
				<input
					value={name}
					onChange={(e) => setName(e.target.value)}
					className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="Tu nombre"
				/>
			</div>
			<div>
				<label className="mb-1 block text-sm font-bold text-ink">WhatsApp / teléfono</label>
				<input
					value={tel}
					onChange={(e) => setTel(e.target.value)}
					className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="+51 9xx xxx xxx"
				/>
			</div>
			{err && <p className="text-sm text-coral">{err}</p>}
			{msg && <p className="text-sm text-ink">{msg}</p>}
			<button
				type="submit"
				disabled={saving}
				className="rounded-xl bg-coral px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-coral-dark disabled:opacity-60"
			>
				{saving ? "Guardando…" : "Guardar cambios"}
			</button>
		</form>
	);
}
