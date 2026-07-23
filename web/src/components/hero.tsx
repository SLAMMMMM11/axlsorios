export function Hero() {
	return (
		<section id="top" className="mx-auto max-w-[1280px] px-5 pb-8 pt-14">
			<div className="flex flex-wrap items-center gap-10">
				<div className="min-w-[280px] flex-1 animate-[fadeUp_0.7s_ease-out]">
					<span className="inline-block whitespace-nowrap rounded-full border border-gold px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-gold-text">
						Souvenirs · Arte · Estilo
					</span>
					<h1 className="mt-5 font-display text-[52px] font-bold leading-[1.05] text-ink">
						Regalos que se
						<br />
						recuerdan para siempre
					</h1>
					<div className="mt-5 h-[3px] w-14 bg-gold" />
					<p className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
						Tazas, cuadros y lapiceros personalizados a tu gusto. Diseños únicos,
						hechos a mano en Perú, con envío a todo el país.
					</p>
					<div className="mt-7 flex flex-wrap gap-3">
						<a
							href="#catalogo"
							className="rounded-full bg-coral px-6 py-3 font-bold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark"
						>
							Ver catálogo
						</a>
						<a
							href="#contacto"
							className="rounded-full border border-ink/20 px-6 py-3 font-bold text-ink transition-colors hover:border-coral hover:text-coral"
						>
							Pedido corporativo
						</a>
					</div>
				</div>
				<div className="min-w-[280px] flex-1 animate-[fadeUp_0.9s_ease-out]">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src="https://tbkwlusprumcycblnool.supabase.co/storage/v1/object/public/product-images/site-hero.jpg"
						alt="Regalos personalizados de Axlsorios"
						className="aspect-[4/3] w-full rounded-3xl object-cover"
					/>
				</div>
			</div>
		</section>
	);
}
