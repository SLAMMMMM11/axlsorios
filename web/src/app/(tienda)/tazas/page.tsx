import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Catálogo de Tazas Personalizadas en Perú | Axlsorios",
	description:
		"Tazas mágicas, tazas enamel de peltre, tazas corporativas y tazas con fotos y frases. Envío seguro a Lima y provincias.",
};

const ALL_ITEMS = [
	{
		id: "magica-01",
		name: "Taza Mágica Sensible al Calor",
		category: "magica",
		price: "S/ 35.00",
		tag: "🔥 Mágica",
		desc: "El diseño y las fotos se revelan al verter café o agua caliente.",
		image: "/tazas/Taza-magica-home.webp",
	},
	{
		id: "enamel-01",
		name: "Taza Enamel Peltre Campestre",
		category: "enamel",
		price: "S/ 38.00",
		tag: "🏕️ Vintage",
		desc: "Acero esmaltado ultra resistente para exteriores, camping y viajes.",
		image: "/tazas/Taza-enamel-home.webp",
	},
	{
		id: "corp-01",
		name: "Taza Corporativa Publicitaria",
		category: "corporativa",
		price: "S/ 25.00",
		tag: "💼 Por Mayor",
		desc: "Ideales para bienvenidas de personal, logos de empresas y eventos.",
		image: "/tazas/Taza-Corporativa-home.webp",
	},
	{
		id: "vidrio-01",
		name: "Taza de Vidrio Transparente para Café",
		category: "especial",
		price: "S/ 32.00",
		tag: "☕ Vidrio",
		desc: "Vidrio templado cristalino para capuchino e infusiones.",
		image: "/tazas/tazas-de-vidrio.webp",
	},
	{
		id: "papa-magica",
		name: "Taza Mágica Día del Padre",
		category: "magica",
		price: "S/ 35.00",
		tag: "❤️ Edición Especial",
		desc: "Mensaje especial que aparece con la temperatura del café.",
		image: "/tazas/magica-papa-03.webp",
	},
	{
		id: "papa-enamel",
		name: "Taza Enamel Peltre Papá Aventurero",
		category: "enamel",
		price: "S/ 38.00",
		tag: "🔥 Más Vendido",
		desc: "Grabado o diseño personalizado en acabado vintage metálico.",
		image: "/tazas/enamel-papa-01.webp",
	},
	{
		id: "homero-simpson",
		name: "Taza Homero Simpson & Memes",
		category: "tematica",
		price: "S/ 28.00",
		tag: "🍩 Humor",
		desc: "Taza de cerámica blanca de 11 oz con diseño de los Simpsons.",
		image: "/tazas/taza-homero-300x300.webp",
	},
	{
		id: "flores-amarillas",
		name: "Taza Flores Amarillas de Regalo",
		category: "tematica",
		price: "S/ 29.00",
		tag: "🌼 Tendencia",
		desc: "Diseño primaveral para aniversarios y detalles románticos.",
		image: "/tazas/taza-flores-amarillas-02-300x300.webp",
	},
	{
		id: "jefes-profesiones",
		name: "Taza para Jefes & Profesiones",
		category: "corporativa",
		price: "S/ 30.00",
		tag: "👔 Oficina",
		desc: "Dedicatoria para el mejor jefe, abogados, doctores e ingenieros.",
		image: "/tazas/Disenos-de-tazas-para-jefes.webp",
	},
	{
		id: "primera-comunion",
		name: "Taza Recuerdos de Primera Comunión",
		category: "tematica",
		price: "S/ 26.00",
		tag: "🕊️ Eventos",
		desc: "Recuerdo especial grabado para bautizos y primera comunión.",
		image: "/tazas/Tazas-de-primera-comunion.webp",
	},
	{
		id: "taza-ositos",
		name: "Taza Ositos Enamorados",
		category: "tematica",
		price: "S/ 28.00",
		tag: "💖 Parejas",
		desc: "Detalle dulce para aniversarios y San Valentín.",
		image: "/tazas/taza-ositos-300x300.webp",
	},
	{
		id: "taza-sarcastica",
		name: "Taza Sarcástica de Oficina",
		category: "tematica",
		price: "S/ 28.00",
		tag: "☕ Humor",
		desc: "Frases divertidas para el café mañanero en la oficina.",
		image: "/tazas/taza-sarcastica-300x300.webp",
	},
];

export default function TazasPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			{/* Breadcrumb */}
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<span className="font-bold text-ink">Catálogo de Tazas Personalizadas</span>
			</div>

			{/* Banner de Presentación */}
			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#FAF4ED] to-[#FBF6F1] p-8 sm:p-12 shadow-sm">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-coral/10 px-4 py-1.5 text-xs font-bold text-coral">
						🇵🇪 Tazas Personalizadas en Perú
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-ink leading-tight">
						Tazas Mágicas, Peltre, Corporativas y Temáticas
					</h1>
					<p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
						Explora nuestro catálogo de tazas con estampado cerámico HD que nunca se descolora.
						Personalizamos con tus fotos, nombres, frases o el logotipo de tu empresa.
					</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Deseo%20cotizar%20tazas%20personalizadas"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-coral-dark transition-all"
						>
							💬 Cotizar por WhatsApp
						</a>
						<a
							href="#galeria"
							className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-6 py-3 text-sm font-bold text-ink hover:border-coral transition-colors"
						>
							Ver Modelos
						</a>
					</div>
				</div>
			</div>

			{/* Grid de Productos Descargados */}
			<div id="galeria" className="mt-12">
				<div className="flex flex-wrap items-center justify-between gap-4 mb-8">
					<h2 className="font-display text-3xl font-extrabold text-ink">
						Catálogo de Modelos Disponibles
					</h2>
					<span className="text-sm font-bold text-muted">
						{ALL_ITEMS.length} modelos destacados
					</span>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
					{ALL_ITEMS.map((item) => (
						<div
							key={item.id}
							className="group overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl"
						>
							<div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FBF6F1]">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={item.image}
									alt={item.name}
									className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
								/>
								<span className="absolute top-3 left-3 rounded-full bg-dark/85 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
									{item.tag}
								</span>
							</div>

							<div className="mt-4">
								<h3 className="font-display text-lg font-extrabold text-ink">{item.name}</h3>
								<p className="mt-1 text-xs text-muted leading-relaxed">{item.desc}</p>
								
								<div className="mt-4 flex items-center justify-between pt-3 border-t border-border/60">
									<span className="text-xl font-extrabold text-coral">{item.price}</span>
									<a
										href={`https://wa.me/51906482963?text=${encodeURIComponent(
											`Hola Axlsorios! Quisiera pedir información de la "${item.name}" (${item.price})`
										)}`}
										target="_blank"
										rel="noopener noreferrer"
										className="rounded-full border border-coral bg-coral/10 px-4 py-1.5 text-xs font-bold text-coral hover:bg-coral hover:text-white transition-all"
									>
										Pedir por WhatsApp
									</a>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
