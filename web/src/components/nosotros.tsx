export function Nosotros() {
	const stats = [
		{ n: "+2,500", label: "pedidos entregados" },
		{ n: "24", label: "regiones del Perú" },
		{ n: "4.9★", label: "calificación promedio" },
	];
	return (
		<section id="nosotros" className="bg-surface">
			<div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-10 px-5 py-16">
				<div className="min-w-[280px] flex-1">
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src="https://tbkwlusprumcycblnool.supabase.co/storage/v1/object/public/product-images/site-nosotros.jpg"
						alt="Souvenirs hechos a mano en Axlsorios"
						className="aspect-[4/3] w-full rounded-3xl object-cover"
					/>
				</div>
				<div className="min-w-[280px] flex-1">
					<span className="text-xs font-bold uppercase tracking-wide text-gold-text">
						Nosotros
					</span>
					<h2 className="mt-2 font-display text-4xl font-bold text-ink">
						Hecho a mano, con cariño peruano
					</h2>
					<p className="mt-4 text-[17px] leading-relaxed text-muted">
						Somos un emprendimiento familiar dedicado a convertir tus recuerdos en
						regalos tangibles. Cada pieza se personaliza a mano y se revisa con cuidado
						antes de llegar a tus manos.
					</p>
					<div className="mt-8 flex flex-wrap gap-8">
						{stats.map((s) => (
							<div key={s.label}>
								<div className="font-display text-3xl font-extrabold text-gold">{s.n}</div>
								<div className="text-sm text-muted">{s.label}</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
