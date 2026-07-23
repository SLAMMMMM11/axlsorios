"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";

function IngresarForm() {
	const router = useRouter();
	const params = useSearchParams();
	const next = params.get("next") || "/mi-cuenta";

	const [mode, setMode] = useState<"login" | "registro">("login");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState<string | null>(
		params.get("error") ? "No se pudo completar el ingreso. Intenta de nuevo." : null,
	);
	const [info, setInfo] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const supabase = createClient();

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);
		setError(null);
		setInfo(null);

		if (mode === "login") {
			const { error } = await supabase.auth.signInWithPassword({ email, password });
			if (error) {
				setError("Correo o contraseña incorrectos.");
				setLoading(false);
				return;
			}
			router.push(next);
			router.refresh();
		} else {
			const { data, error } = await supabase.auth.signUp({
				email,
				password,
				options: {
					data: { full_name: name.trim() },
					emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
				},
			});
			if (error) {
				setError(
					error.message.includes("already")
						? "Ya existe una cuenta con este correo. Inicia sesión."
						: "No se pudo crear la cuenta. Revisa los datos.",
				);
				setLoading(false);
				return;
			}
			// Si el proyecto exige confirmación por correo, no habrá sesión aún.
			if (!data.session) {
				setInfo("Te enviamos un correo para confirmar tu cuenta. Revísalo para continuar.");
				setLoading(false);
				return;
			}
			router.push(next);
			router.refresh();
		}
	};

	const signInWithGoogle = async () => {
		setError(null);
		await supabase.auth.signInWithOAuth({
			provider: "google",
			options: {
				redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
			},
		});
	};

	const resetPassword = async () => {
		if (!email.trim()) {
			setError("Escribe tu correo arriba y vuelve a tocar “¿Olvidaste tu contraseña?”.");
			return;
		}
		setError(null);
		const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
			redirectTo: `${window.location.origin}/auth/callback?next=/mi-cuenta/clave`,
		});
		if (error) setError("No se pudo enviar el correo de recuperación.");
		else setInfo("Te enviamos un correo para restablecer tu contraseña.");
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-cream px-4 py-10">
			<div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-[0_22px_42px_rgba(46,42,46,0.09)]">
				<Link href="/" className="mb-6 flex flex-col items-center gap-2">
					<Image src="/logo.png" alt="Axlsorios" width={52} height={52} className="rounded-full" />
					<span className="font-display text-xl font-bold text-coral">axlsorios</span>
				</Link>

				{/* Tabs */}
				<div className="mb-6 grid grid-cols-2 rounded-xl bg-cream p-1 text-sm font-bold">
					<button
						onClick={() => { setMode("login"); setError(null); setInfo(null); }}
						className={`rounded-lg py-2 transition-colors ${mode === "login" ? "bg-white text-coral shadow-sm" : "text-muted"}`}
					>
						Iniciar sesión
					</button>
					<button
						onClick={() => { setMode("registro"); setError(null); setInfo(null); }}
						className={`rounded-lg py-2 transition-colors ${mode === "registro" ? "bg-white text-coral shadow-sm" : "text-muted"}`}
					>
						Crear cuenta
					</button>
				</div>

				<button
					onClick={signInWithGoogle}
					className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white py-3 text-sm font-bold text-ink transition-colors hover:border-coral"
				>
					<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
						<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" />
						<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
						<path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
						<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38Z" />
					</svg>
					Continuar con Google
				</button>

				<div className="mb-4 flex items-center gap-3 text-xs text-muted">
					<div className="h-px flex-1 bg-border" /> o con tu correo <div className="h-px flex-1 bg-border" />
				</div>

				<form onSubmit={submit}>
					{mode === "registro" && (
						<>
							<label className="mb-1 block text-sm font-bold text-ink">Nombre</label>
							<input
								value={name}
								onChange={(e) => setName(e.target.value)}
								required
								className="mb-4 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
								placeholder="Tu nombre"
							/>
						</>
					)}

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
						minLength={6}
						className="mb-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-coral"
						placeholder="••••••••"
					/>

					{mode === "login" && (
						<button
							type="button"
							onClick={resetPassword}
							className="mb-4 block text-left text-xs font-semibold text-coral hover:underline"
						>
							¿Olvidaste tu contraseña?
						</button>
					)}

					{error && <p className="mb-4 text-sm text-coral">{error}</p>}
					{info && <p className="mb-4 rounded-lg bg-cream px-3 py-2 text-sm text-ink">{info}</p>}

					<button
						type="submit"
						disabled={loading}
						className="mt-2 w-full rounded-xl bg-coral py-3 font-extrabold text-white transition-colors hover:bg-coral-dark disabled:opacity-60"
					>
						{loading ? "Un momento…" : mode === "login" ? "Ingresar" : "Crear mi cuenta"}
					</button>
				</form>

				<p className="mt-5 text-center text-xs text-muted">
					Al continuar aceptas nuestros{" "}
					<Link href="/terminos" className="text-coral hover:underline">Términos</Link> y{" "}
					<Link href="/privacidad" className="text-coral hover:underline">Privacidad</Link>.
				</p>
			</div>
		</div>
	);
}

export default function IngresarPage() {
	return (
		<Suspense fallback={null}>
			<IngresarForm />
		</Suspense>
	);
}
