import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 text-center">
			<Image src="/logo.png" alt="Axlsorios" width={72} height={72} className="rounded-full" />
			<div className="mt-6 font-display text-7xl font-extrabold text-coral">404</div>
			<h1 className="mt-2 font-display text-2xl font-bold text-ink">
				No encontramos esta página
			</h1>
			<p className="mt-3 max-w-sm text-muted">
				Puede que el enlace esté roto o el producto ya no exista. Volvamos a lo bueno.
			</p>
			<div className="mt-7 flex flex-wrap justify-center gap-3">
				<Link
					href="/"
					className="rounded-full bg-coral px-6 py-3 font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark"
				>
					Ir a la tienda
				</Link>
				<Link
					href="/#catalogo"
					className="rounded-full border border-ink/20 px-6 py-3 font-bold text-ink transition-colors hover:border-coral hover:text-coral"
				>
					Ver catálogo
				</Link>
			</div>
		</main>
	);
}
