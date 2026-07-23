"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function CuentaPage() {
	const [password, setPassword] = useState("");
	const [confirm, setConfirm] = useState("");
	const [loading, setLoading] = useState(false);
	const [msg, setMsg] = useState<{ type: "ok" | "error"; text: string } | null>(null);

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		setMsg(null);
		if (password.length < 8) {
			setMsg({ type: "error", text: "La contraseña debe tener al menos 8 caracteres." });
			return;
		}
		if (password !== confirm) {
			setMsg({ type: "error", text: "Las contraseñas no coinciden." });
			return;
		}
		setLoading(true);
		const supabase = createClient();
		const { error } = await supabase.auth.updateUser({ password });
		setLoading(false);
		if (error) {
			setMsg({ type: "error", text: "No se pudo cambiar. Intenta de nuevo." });
		} else {
			setMsg({ type: "ok", text: "¡Contraseña actualizada! Úsala la próxima vez que ingreses." });
			setPassword("");
			setConfirm("");
		}
	};

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Mi cuenta</h1>

			<form
				onSubmit={submit}
				className="max-w-md rounded-2xl border border-border bg-surface p-6"
			>
				<h2 className="mb-4 text-lg font-bold text-ink">Cambiar contraseña</h2>

				<label className="mb-1 block text-sm font-bold text-ink">Nueva contraseña</label>
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					className="mb-4 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="Mínimo 8 caracteres"
				/>

				<label className="mb-1 block text-sm font-bold text-ink">Repetir contraseña</label>
				<input
					type="password"
					value={confirm}
					onChange={(e) => setConfirm(e.target.value)}
					className="mb-4 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="Repite la nueva contraseña"
				/>

				{msg && (
					<p
						className={`mb-4 rounded-xl px-4 py-3 text-sm ${
							msg.type === "ok"
								? "bg-[#E4EFE0] text-[#3E7A3C]"
								: "bg-coral-tint text-coral-dark"
						}`}
					>
						{msg.text}
					</p>
				)}

				<button
					type="submit"
					disabled={loading}
					className="w-full rounded-xl bg-coral py-3 font-extrabold text-white transition-colors hover:bg-coral-dark disabled:opacity-60"
				>
					{loading ? "Guardando…" : "Cambiar contraseña"}
				</button>
			</form>
		</div>
	);
}
