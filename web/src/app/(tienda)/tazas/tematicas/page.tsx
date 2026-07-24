import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Tazas Temáticas, Memes, Aniversarios y Regalos | Axlsorios",
	description:
		"Tazas de Los Simpsons, Flores Amarillas, Primera Comunión, Parejas y Series. Diseños creativos listos para regalar.",
};

const PRODUCTS = [
	{
		id: "homero",
		name: "Taza Homero Simpson & Memes",
		price: "S/ 28.00",
		tag: "🍩 HUMOR",
		desc: "Impresión de alta definición con ilustraciones divertidas de los Simpsons.",
		image: "/tazas/taza-homero-300x300.webp",
	},
	{
		id: "flores",
		name: "Taza Flores Amarillas de Regalo",
		price: "S/ 29.00",
		tag: "🌼 TENDENCIA",
		desc: "Diseño romántico primaveral ideal para detalles especiales y aniversarios.",
		image: "/tazas/taza-flores-amarillas-02-300x300.webp",
	},
	{
		id: "comunion",
		name: "Taza Recuerdos de Primera Comunión",
		price: "S/ 26.00",
		tag: "🕊️ EVENTOS",
		desc: "Diseño delicado personalizado con el nombre del bautizado o comulgante.",
		image: "/tazas/Tazas-de-primera-comunion.webp",
	},
	{
		id: "ositos",
		name: "Taza Ositos Amorosos Parejas",
		price: "S/ 28.00",
		tag: "💖 AMOR",
		desc: "Detalle especial para parejas, aniversarios y San Valentín.",
		image: "/tazas/taza-ositos-300x300.webp",
	},
	{
		id: "sarcastica",
		name: "Taza Sarcástica de Oficina",
		price: "S/ 28.00",
		tag: "☕ HUMOR",
		desc: "Frases graciosas para alegrar la jornada de trabajo.",
		image: "/tazas/taza-sarcastica-300x300.webp",
	},
	{
		id: "diadelpadre",
		name: "Taza Edición Especial Mamá & Papá",
		price: "S/ 29.00",
		tag: "🎁 FAMILIA",
		desc: "Impresión con fotos familiares y mensajes emotivos.",
		image: "/tazas/DIA-DEL-PADRE-TAZA-preventa.webp",
	},
];

export default function TazasTematicasPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<Link href="/tazas" className="hover:text-coral">Tazas</Link>
				<span>/</span>
				<span className="font-bold text-ink">Tazas Temáticas</span>
			</div>

			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#D9636B] to-[#B94A57] p-8 sm:p-12 text-white shadow-xl">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold text-white">
						🎨 Diseños Creativos & Fechas Especiales
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
						Tazas Temáticas & Regalos
					</h1>
					<p className="mt-4 text-base sm:text-lg text-rose-100 leading-relaxed">
						Series, memes, aniversarios, recuerdos de eventos y personajes icónicos. Encuentra o crea la temática perfecta.
					</p>
					<div className="mt-6">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Quiero%20pedir%20una%20Taza%20Tem%C3%A1tica%20personalizada"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-extrabold text-coral shadow-md hover:bg-cream transition-all"
						>
							💬 Cotizar Taza Temática
						</a>
					</div>
				</div>
			</div>

			<div className="mt-12">
				<h2 className="font-display text-3xl font-extrabold text-ink mb-6">
					Galería de Tazas Temáticas
				</h2>

				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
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

							<div className="mt-5 flex items-center justify-between pt-4 border-t border-border">
								<span className="text-2xl font-extrabold text-coral">{p.price}</span>
								<a
									href={`https://wa.me/51906482963?text=${encodeURIComponent(
										`Hola Axlsorios! Quisiera pedir la "${p.name}" (${p.price})`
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
