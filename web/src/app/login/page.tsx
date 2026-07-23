"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const signIn = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		const supabase = createClient();
		const { error } = await supabase.auth.signInWithPassword({ email, password });
		if (error) {
			setError("Correo o contraseña incorrectos.");
			setLoading(false);
			return;
		}
		router.push("/admin");
		router.refresh();
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-cream px-4">
			<form
				onSubmit={signIn}
				className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-[0_22px_42px_rgba(46,42,46,0.09)]"
			>
				<div className="mb-6 flex flex-col items-center gap-2">
					<Image src="/logo.png" alt="Axlsorios" width={52} height={52} className="rounded-full" />
					<span className="font-display text-xl font-bold text-coral">axlsorios admin</span>
				</div>

				<label className="mb-1 block text-sm font-bold text-ink">Correo</label>
				<input
					type="email"
					value={email}
					onChange={(e) => setEmail(e.target.value)}
					required
					className="mb-4 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="tu@correo.com"
				/>

				<label className="mb-1 block text-sm font-bold text-ink">Contraseña</label>
				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					required
					className="mb-4 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
					placeholder="••••••••"
				/>

				{error && <p className="mb-4 text-sm text-coral">{error}</p>}

				<button
					type="submit"
					disabled={loading}
					className="w-full rounded-xl bg-coral py-3 font-extrabold text-white transition-colors hover:bg-coral-dark disabled:opacity-60"
				>
					{loading ? "Ingresando…" : "Ingresar"}
				</button>
			</form>
		</div>
	);
}
