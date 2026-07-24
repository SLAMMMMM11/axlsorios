import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Tazas Enamel Peltre de Acero Esmaltado | Axlsorios",
	description:
		"Tazas enamel peltre personalizadas estilo vintage. Ultra resistentes e ideales para trekking, camping y regalo especial.",
};

const PRODUCTS = [
	{
		id: "enamel-classic",
		name: "Taza Enamel Peltre Vintage 12oz",
		price: "S/ 38.00",
		tag: "🏕️ VINTAGE",
		desc: "Cuerpo de acero esmaltado con borde de metal pulido. Ligera, irrompible e ideal para bebidas frías o calientes al aire libre.",
		image: "/tazas/Taza-enamel-home.webp",
		features: ["Acero esmaltado ultra resistente", "Capacidad 12 oz (350 ml)", "Apta para acampar y viajes"],
	},
	{
		id: "enamel-papa",
		name: "Taza Enamel Papá Aventurero",
		price: "S/ 38.00",
		tag: "🔥 MÁS VENDIDA",
		desc: "Diseño vintage grabado para papás que aman los viajes, la naturaleza y el café.",
		image: "/tazas/enamel-papa-01.webp",
		features: ["Impresión indeleble de alta calidad", "Resistente a caídas y golpes", "Borde liso e higiénico"],
	},
	{
		id: "enamel-collamin",
		name: "Taza Enamel Diseño Campestre Custom",
		price: "S/ 40.00",
		tag: "✨ EDICIÓN LIMITADA",
		desc: "Personalízala con tu nombre, logo o ilustración tipo trekking.",
		image: "/tazas/collamin.webp",
		features: ["Diseño 100% personalizado", "Fácil de lavar", "Estilo retro único"],
	},
];

export default function TazasEnamelPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<Link href="/tazas" className="hover:text-coral">Tazas</Link>
				<span>/</span>
				<span className="font-bold text-ink">Tazas Enamel / Peltre</span>
			</div>

			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#9A6A3E] to-[#7A5433] p-8 sm:p-12 text-white shadow-xl">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold text-white">
						🏕️ Estilo Vintage & Campestre
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
						Tazas Enamel / Peltre
					</h1>
					<p className="mt-4 text-base sm:text-lg text-amber-100 leading-relaxed">
						Fabricadas en acero esmaltado de alta densidad. Tazas vintage ultra resistentes, ligeras y perfectas para regalar a aventureros y viajeros.
					</p>
					<div className="mt-6">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Quiero%20pedir%20una%20Taza%20Enamel%20Peltre"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-coral-dark transition-all"
						>
							💬 Cotizar Taza Enamel
						</a>
					</div>
				</div>
			</div>

			<div className="mt-12">
				<h2 className="font-display text-3xl font-extrabold text-ink mb-6">
					Colección Tazas Enamel / Peltre
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{PRODUCTS.map((p) => (
						<div key={p.id} className="overflow-hidden rounded-3xl border border-border bg-white p-5 shadow-sm transition-all hover:shadow-xl">
							<div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FAF4ED]">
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
