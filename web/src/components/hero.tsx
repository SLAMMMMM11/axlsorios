export function Hero() {
	return (
		<section id="top" className="mx-auto max-w-[1280px] px-5 pb-10 pt-10 md:pt-14">
			<div className="flex flex-wrap items-center gap-10 lg:gap-14">
				{/* Columna Izquierda: Copy + CTAs */}
				<div className="min-w-[300px] flex-1 animate-[fadeUp_0.7s_ease-out]">
					<div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-[#FAF4ED] px-4 py-1.5 text-xs font-bold text-gold-text shadow-sm">
						<span className="flex h-2 w-2 rounded-full bg-coral animate-pulse" />
						<span>Souvenirs Artesanales · Personalizados en Perú 🇵🇪</span>
					</div>

					<h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] text-ink sm:text-5xl lg:text-[54px]">
						El regalo perfecto para{" "}
						<span className="relative inline-block text-coral underline decoration-gold/60 decoration-wavy decoration-2">
							quien más quieres
						</span>
					</h1>

					<p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
						Crea recuerdos inolvidables para aniversarios, cumpleaños o regalos corporativos.
						Personalizamos tazas, cuadros y lapiceros grabado láser con nombres, fotos y dedicatorias especiales.
					</p>

					{/* Botones de Acción */}
					<div className="mt-7 flex flex-wrap items-center gap-3">
						<a
							href="#catalogo"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 text-base font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark"
						>
							<span>🎨 Diseñar & Personalizar</span>
						</a>
						<a
							href="https://wa.me/51906482963?text=Hola%20Axlsorios!%20Quisiera%20consultar%20por%20un%20pedido%20personalizado"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-6 py-3.5 text-base font-bold text-ink transition-colors hover:border-coral hover:text-coral shadow-sm"
						>
							<span>💬 Consulta por WhatsApp</span>
						</a>
					</div>

					{/* Badges de Confianza Local Peruana */}
					<div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border/80 pt-5 text-xs font-bold text-muted">
						<div className="flex items-center gap-1.5">
							<span className="text-base">⚡</span>
							<span>Pago fácil con <strong>Yape / Plin</strong></span>
						</div>
						<div className="h-3 w-px bg-border hidden sm:block" />
						<div className="flex items-center gap-1.5">
							<span className="text-base">🚚</span>
							<span>Envíos por <strong>Olva & Shalom</strong></span>
						</div>
						<div className="h-3 w-px bg-border hidden sm:block" />
						<div className="flex items-center gap-1.5">
							<span className="text-base">❤️</span>
							<span>Garantía de acabado <strong>100% artesanal</strong></span>
						</div>
					</div>
				</div>

				{/* Columna Derecha: Imagen Destacada + Card Flotante */}
				<div className="relative min-w-[300px] flex-1 animate-[fadeUp_0.9s_ease-out]">
					<div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
						{/* eslint-disable-next-line @next/next/no-img-element */}
						<img
							src="https://tbkwlusprumcycblnool.supabase.co/storage/v1/object/public/product-images/site-hero.jpg"
							alt="Regalos personalizados de Axlsorios"
							className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105"
						/>
						{/* Overlay de gradiente suave */}
						<div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

						{/* Tag en la imagen */}
						<div className="absolute top-4 left-4 rounded-full bg-surface/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-extrabold text-ink shadow-md">
							✨ Simulación en Vivo 3D
						</div>
					</div>

					{/* Card Flotante de Experiencia Real */}
					<div className="absolute -bottom-5 -left-3 sm:-left-6 max-w-[260px] rounded-2xl border border-gold/30 bg-surface/95 p-4 shadow-xl backdrop-blur-md">
						<div className="flex items-center gap-2">
							<div className="flex text-gold">★★★★★</div>
							<span className="text-xs font-bold text-ink">4.9 / 5.0</span>
						</div>
						<p className="mt-1 text-xs text-muted leading-tight">
							&ldquo;La taza con grabado con nuestra foto quedó idéntica. ¡A mi esposo le encantó!&rdquo;
						</p>
						<p className="mt-1 text-[11px] font-bold text-gold-text">
							— Camila V., Miraflores
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
