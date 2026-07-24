import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Tazas de Vidrio Transparente para Café e Infusiones | Axlsorios",
	description:
		"Tazas de vidrio templado transparente grabadas. Ideales para café espresso, capuchino, mocaccino e infusiones.",
};

const PRODUCTS = [
	{
		id: "vidrio-classic",
		name: "Taza de Vidrio Templado Transparente",
		price: "S/ 32.00",
		tag: "☕ ESPECIAL",
		desc: "Vidrio cristalino de alta densidad resistente al calor. Resalta las capas de café, capuchino e infusiones.",
		image: "/tazas/tazas-de-vidrio.webp",
		features: ["Capacidad 10 oz / 300 ml", "Resistente a choques térmicos", "Grabado de alta precisión"],
	},
	{
		id: "vidrio-pila",
		name: "Taza de Vidrio Batería / Level Up",
		price: "S/ 34.00",
		tag: "⚡ TENDENCIA",
		desc: "Diseño moderno con indicador de carga para acompañar tus mañanas de café.",
		image: "/tazas/taza-de-pila-para-cafe-300x300.webp",
		features: ["Superficie transparente translúcida", "Apto para lavavajillas", "Diseño minimalista"],
	},
];

export default function TazasVidrioPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<Link href="/tazas" className="hover:text-coral">Tazas</Link>
				<span>/</span>
				<span className="font-bold text-ink">Tazas de Vidrio</span>
			</div>

			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#3A3540] to-[#504A57] p-8 sm:p-12 text-white shadow-xl">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold text-white">
						☕ Cristalino & Elegante
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
						Tazas de Vidrio Transparente
					</h1>
					<p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
						Disfruta de la experiencia visual del café espresso o infusiones en tazas de vidrio templado transparente grabadas con el detalle que elijas.
					</p>
					<div className="mt-6">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Quiero%20pedir%20una%20Taza%20de%20Vidrio%20Transparente"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-coral-dark transition-all"
						>
							💬 Cotizar Taza de Vidrio
						</a>
					</div>
				</div>
			</div>

			<div className="mt-12">
				<h2 className="font-display text-3xl font-extrabold text-ink mb-6">
					Modelos en Vidrio Transparente
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
					{PRODUCTS.map((p) => (
						<div key={p.id} className="overflow-hidden rounded-3xl border border-border bg-white p-5 shadow-sm transition-all hover:shadow-xl">
							<div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FBF6F1]">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={p.image} alt={p.name} className="h-full w-full object-cover" />
								<span className="absolute top-3 left-3 rounded-full bg-dark/85 px-3 py-1 text-[10px] font-bold text-white">
									{p.tag}
								</span>
							</div>

							<h3 className="mt-4 font-display text-xl font-extrabold text-ink">{p.name}</h3>
							<p className="mt-2 text-xs text-muted leading-relaxed">{p.desc}</p>

							<ul className="mt-3 space-y-1 text-xs text-muted">
								{p.features.map((f) => (
									<li key={f} className="flex items-center gap-1.5">
										<span className="text-coral">✓</span> {f}
									</li>
								))}
							</ul>

							<div className="mt-5 flex items-center justify-between pt-4 border-t border-border">
								<span className="text-2xl font-extrabold text-coral">{p.price}</span>
								<a
									href={`https://wa.me/51906482963?text=${encodeURIComponent(
										`Hola Axlsorios! Quisiera consultar la "${p.name}" (${p.price})`
									)}`}
									target="_blank"
									rel="noopener noreferrer"
									className="rounded-full bg-coral px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-coral-dark transition-all"
								>
									Pedir por WhatsApp
								</a>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
