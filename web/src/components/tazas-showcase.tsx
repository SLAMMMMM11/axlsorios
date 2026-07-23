"use client";

import Link from "next/link";

const MUG_TYPES = [
	{
		title: "Tazas Mágicas",
		badge: "🔥 Revelado por Temperatura",
		desc: "El diseño aparece mágicamente cuando viertes líquido caliente. ¡Sorpresa garantizada!",
		image: "/tazas/Taza-magica-home.webp",
		tag: "Popular",
	},
	{
		title: "Tazas Enamel / Peltre",
		badge: "🏕️ Vintage & Campestre",
		desc: "Tazas metálicas ultra resistentes de acero esmaltado. Ideales para viajes, camping y exteriores.",
		image: "/tazas/Taza-enamel-home.webp",
		tag: "Resistente",
	},
	{
		title: "Tazas Corporativas",
		badge: "💼 Merchandising al Por Mayor",
		desc: "Logotipos corporativos y frases motivacionales para equipos de trabajo y regalos institucionales.",
		image: "/tazas/Taza-Corporativa-home.webp",
		tag: "Corporativo",
	},
	{
		title: "Tazas de Vidrio Transparente",
		badge: "☕ Estilo Elegante & Capuchino",
		desc: "Vidrio templado cristalino de alta densidad. Resalta capas de café, infusiones y tés.",
		image: "/tazas/tazas-de-vidrio.webp",
		tag: "Especial",
	},
];

const THEMED_GALLERY = [
	{ title: "Taza Homero Simpson", image: "/tazas/taza-homero-300x300.webp", category: "Humor & Series" },
	{ title: "Tazas de Flores Amarillas", image: "/tazas/taza-flores-amarillas-02-300x300.webp", category: "Fechas Especiales" },
	{ title: "Taza para Jefes & Profesiones", image: "/tazas/Disenos-de-tazas-para-jefes.webp", category: "Oficina & Jefes" },
	{ title: "Tazas de Primera Comunión", image: "/tazas/Tazas-de-primera-comunion.webp", category: "Recuerdos & Eventos" },
	{ title: "Taza Ositos Amorosos", image: "/tazas/taza-ositos-300x300.webp", category: "Parejas & Aniversario" },
	{ title: "Taza Día del Padre Special", image: "/tazas/DIA-DEL-PADRE-TAZA-preventa.webp", category: "Mamá & Papá" },
];

export function TazasShowcase() {
	return (
		<section className="mx-auto max-w-[1280px] px-5 py-12">
			{/* Encabezado */}
			<div className="flex flex-wrap items-end justify-between gap-4 mb-10">
				<div>
					<span className="inline-block rounded-full border border-coral/40 bg-coral/10 px-4 py-1 text-xs font-bold text-coral">
						☕ Colección Completa de Tazas
					</span>
					<h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-ink">
						Variedad de Modelos & Estilos de Tazas en Perú
					</h2>
					<p className="mt-2 text-base text-muted max-w-2xl">
						Desde tazas térmicas sensibles al calor hasta modelos campestres de peltre y acabado cerámico brillante.
					</p>
				</div>
				<Link
					href="/tazas"
					className="rounded-full bg-coral px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-coral-dark transition-all"
				>
					Ver Galería Completa →
				</Link>
			</div>

			{/* Grid de Tipos de Tazas Principales */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
				{MUG_TYPES.map((type) => (
					<div
						key={type.title}
						className="group relative overflow-hidden rounded-3xl border border-border bg-white p-4 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl"
					>
						<div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FBF6F1]">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={type.image}
								alt={type.title}
								className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
							/>
							<span className="absolute top-3 left-3 rounded-full bg-dark/85 backdrop-blur-md px-3 py-1 text-[10px] font-bold text-white uppercase">
								{type.tag}
							</span>
						</div>
						<div className="mt-4">
							<span className="text-xs font-bold text-gold-text">{type.badge}</span>
							<h3 className="mt-1 font-display text-xl font-extrabold text-ink">{type.title}</h3>
							<p className="mt-2 text-xs text-muted leading-relaxed">{type.desc}</p>
						</div>
					</div>
				))}
			</div>

			{/* Galería de Diseños Temáticos Reales */}
			<div className="mt-14 rounded-3xl border border-border bg-surface p-8">
				<h3 className="font-display text-2xl font-extrabold text-ink text-center mb-2">
					Diseños & Temáticas Favoritas
				</h3>
				<p className="text-center text-sm text-muted mb-8">
					Impresión HD en alta definición que resiste cientos de lavados sin perder color ni brillo.
				</p>

				<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
					{THEMED_GALLERY.map((item) => (
						<div key={item.title} className="group overflow-hidden rounded-2xl border border-border bg-white p-2 text-center shadow-xs hover:border-coral transition-colors">
							<div className="aspect-square overflow-hidden rounded-xl bg-[#FBF6F1]">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={item.image}
									alt={item.title}
									className="h-full w-full object-cover group-hover:scale-105 transition-transform"
								/>
							</div>
							<p className="mt-2 text-[11px] font-bold text-gold-text">{item.category}</p>
							<p className="text-xs font-extrabold text-ink line-clamp-1">{item.title}</p>
						</div>
					))}
				</div>
			</div>

			{/* Infografía de Proceso en 3 Pasos */}
			<div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
				<div className="rounded-3xl border border-border bg-[#FAF4ED] p-6">
					<div className="mx-auto h-20 w-20 overflow-hidden rounded-2xl bg-white p-3 shadow-sm border border-gold/30 flex items-center justify-center">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/tazas/Icono-elige.webp" alt="Elige tu taza" className="h-full w-full object-contain" />
					</div>
					<h4 className="mt-4 font-extrabold text-ink text-lg">1. Elige tu Modelo</h4>
					<p className="mt-2 text-xs text-muted leading-relaxed">
						Selecciona entre tazas mágicas, blancas de 11oz/15oz, peltre o modelos de vidrio cristalino.
					</p>
				</div>

				<div className="rounded-3xl border border-border bg-[#FAF4ED] p-6">
					<div className="mx-auto h-20 w-20 overflow-hidden rounded-2xl bg-white p-3 shadow-sm border border-gold/30 flex items-center justify-center">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/tazas/Icono-diseno.webp" alt="Personaliza por WhatsApp" className="h-full w-full object-contain" />
					</div>
					<h4 className="mt-4 font-extrabold text-ink text-lg">2. Ajustamos tu Diseño</h4>
					<p className="mt-2 text-xs text-muted leading-relaxed">
						Envías tu foto, frase o logo de empresa por WhatsApp y coordinamos la vista previa final antes de imprimir.
					</p>
				</div>

				<div className="rounded-3xl border border-border bg-[#FAF4ED] p-6">
					<div className="mx-auto h-20 w-20 overflow-hidden rounded-2xl bg-white p-3 shadow-sm border border-gold/30 flex items-center justify-center">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img src="/tazas/Icono-recibe.webp" alt="Recibe en todo Perú" className="h-full w-full object-contain" />
					</div>
					<h4 className="mt-4 font-extrabold text-ink text-lg">3. Recibe en Todo el Perú</h4>
					<p className="mt-2 text-xs text-muted leading-relaxed">
						Despachamos empaquetado antichoque a domicilio en Lima o agencia Olva / Shalom en provincias.
					</p>
				</div>
			</div>
		</section>
	);
}
