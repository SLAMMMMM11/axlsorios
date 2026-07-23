"use client";

import { useState } from "react";
import { updatePassword } from "@/app/mi-cuenta/actions";

export function PasswordForm() {
	const [pw, setPw] = useState("");
	const [pw2, setPw2] = useState("");
	const [saving, setSaving] = useState(false);
	const [msg, setMsg] = useState<string | null>(null);
	const [err, setErr] = useState<string | null>(null);

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		setMsg(null);
		setErr(null);
		if (pw !== pw2) {
			setErr("Las contraseñas no coinciden.");
			return;
		}
		setSaving(true);
		const res = await updatePassword(pw);
		setSaving(false);
		if (res.ok) {
			setMsg("Contraseña actualizada.");
			setPw("");
			setPw2("");
		} else {
			setErr(res.error);
		}
	};

	return (
		<form onSubmit={submit} className="space-y-4">
			<div>
				<label className="mb-1 block text-sm font-bold text-ink">Nueva contraseña</label>
				<input
					type="password"
					value={pw}
					onChange={(e) => setPw(e.target.value)}
					required
					minLength={6}
					className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="••••••••"
				/>
			</div>
			<div>
				<label className="mb-1 block text-sm font-bold text-ink">Repetir contraseña</label>
				<input
					type="password"
					value={pw2}
					onChange={(e) => setPw2(e.target.value)}
					required
					minLength={6}
					className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="••••••••"
				/>
			</div>
			{err && <p className="text-sm text-coral">{err}</p>}
			{msg && <p className="text-sm text-ink">{msg}</p>}
			<button
				type="submit"
				disabled={saving}
				className="rounded-xl bg-coral px-6 py-3 text-sm font-extrabold text-white hover:bg-coral-dark disabled:opacity-60"
			>
				{saving ? "Guardando…" : "Actualizar contraseña"}
			</button>
		</form>
	);
}
