"use client";

const CLIENT_LOGOS = [
	{ name: "Microsoft", logo: "/tazas/MICROSOFT.webp" },
	{ name: "Toyota", logo: "/tazas/toyota-e1737051583799.webp" },
	{ name: "Casinelli", logo: "/tazas/Casinelli-logo_1.webp" },
	{ name: "ESAN Graduate School", logo: "/tazas/Esan-Logo.png" },
	{ name: "La Positiva Seguros", logo: "/tazas/LA-POSITIVA-SEGUROS.webp" },
	{ name: "MegaPlaza", logo: "/tazas/Megaplaza-logo.png" },
	{ name: "Interfondos Safi", logo: "/tazas/Interfondos-Logo.png" },
	{ name: "iStore", logo: "/tazas/Istore-Logo.png" },
	{ name: "Andean Peru", logo: "/tazas/andeanperu.webp" },
	{ name: "Incas Expeditions", logo: "/tazas/Incas-expeditions-logo.webp" },
	{ name: "Amazon Garden Lodge", logo: "/tazas/Amazon-garden-lodge-logo.webp" },
	{ name: "Gramsa", logo: "/tazas/GRAMSA.webp" },
];

export function CorporateShowcase() {
	return (
		<section className="mx-auto max-w-[1280px] px-5 py-12">
			<div className="rounded-3xl border border-border bg-[#FAF4ED] p-8 sm:p-12 shadow-sm">
				<div className="text-center max-w-2xl mx-auto">
					<span className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-xs font-bold text-gold-text">
						🏢 Regalos Corporativos & Merchandising
					</span>
					<h2 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-ink">
						Más de 500+ empresas confían en nuestras tazas personalizadas
					</h2>
					<p className="mt-3 text-base text-muted">
						Diseñamos tazas publicitarias de alta durabilidad para bienvenidas de colaboradores, aniversarios de empresa y merchandising exclusivo.
					</p>
				</div>

				{/* Grid de Logos de Clientes */}
				<div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
					{CLIENT_LOGOS.map((client) => (
						<div
							key={client.name}
							className="flex h-20 items-center justify-center rounded-2xl border border-border/70 bg-white p-4 transition-all hover:scale-105 hover:shadow-md"
						>
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={client.logo}
								alt={`Cliente corporativo ${client.name}`}
								className="max-h-12 max-w-full object-contain grayscale opacity-80 transition-all hover:grayscale-0 hover:opacity-100"
							/>
						</div>
					))}
				</div>

				{/* Galería de Trabajos Reales en Oficinas */}
				<div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
					<div className="relative overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src="/tazas/Portada-de-oficina.webp"
							alt="Tazas personalizadas corporativas en oficina"
							className="aspect-[16/10] w-full rounded-xl object-cover"
						/>
						<div className="p-4">
							<h3 className="font-extrabold text-ink text-lg">Sets de Bienvenida & Packs Corporativos</h3>
							<p className="text-sm text-muted mt-1">
								Acabados impecables con estampado cerámico apto para lavavajillas y microondas.
							</p>
						</div>
					</div>

					<div className="relative overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src="/tazas/WhatsApp-Image-2025-09-02-at-9.33.53-AM.jpeg"
							alt="Entrega masiva de tazas personalizadas en Perú"
							className="aspect-[16/10] w-full rounded-xl object-cover"
						/>
						<div className="p-4">
							<h3 className="font-extrabold text-ink text-lg">Producción a Gran Escala en Tiempo Récord</h3>
							<p className="text-sm text-muted mt-1">
								Despachos seguros embalados uno a uno con caja individual y protección antichoque.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
