import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: "Tazas Mágicas Personalizadas Sensibles al Calor | Axlsorios",
	description:
		"Tazas mágicas que cambian de color con líquido caliente. Descubre nuestra colección con revelado de foto y dedicatoria.",
};

const PRODUCTS = [
	{
		id: "magica-classic",
		name: "Taza Mágica Sensible al Calor 11oz",
		price: "S/ 35.00",
		tag: "🔥 MÁS VENDIDA",
		desc: "Apariencia negra mate en frío. Al verter café o agua caliente, tu foto y mensaje se revelan en alta definición.",
		image: "/tazas/Taza-magica-home.webp",
		features: ["Capacidad 11 oz (325 ml)", "Sublimación térmica de alta densidad", "Revelado instantáneo en 5 segundos"],
	},
	{
		id: "magica-papa",
		name: "Taza Mágica Edición Día del Padre",
		price: "S/ 35.00",
		tag: "💖 REGALO ESPECIAL",
		desc: "Sorprende a papá con un mensaje de agradecimiento y su foto favorita que aparece mágicamente.",
		image: "/tazas/magica-papa-03.webp",
		features: ["Empaque de regalo incluido", "Impresión panorámica 360°", "Diseño personalizable"],
	},
	{
		id: "magica-mascara",
		name: "Taza Mágica Negra Brillante Premium",
		price: "S/ 38.00",
		tag: "✨ ACABADO LUXURY",
		desc: "Acabado cerámico ultra liso con pigmento termo-reactivo de alta sensibilidad.",
		image: "/tazas/mascara-Ytb.webp",
		features: ["Sensibilidad térmica de larga duración", "Compatible con líquido hirviendo", "Resistente al uso diario"],
	},
];

export default function TazasMagicasPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			{/* Breadcrumb */}
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<Link href="/tazas" className="hover:text-coral">Tazas</Link>
				<span>/</span>
				<span className="font-bold text-ink">Tazas Mágicas</span>
			</div>

			{/* Hero Categoria */}
			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#241F23] to-[#3A3540] p-8 sm:p-12 text-white shadow-xl">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-xs font-bold text-gold">
						🔥 Revelado por Temperatura
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
						Tazas Mágicas Personalizadas
					</h1>
					<p className="mt-4 text-base sm:text-lg text-muted-on-dark leading-relaxed">
						El regalo sorpresa definitivo. En frío lucen como una taza negra elegante; al verter café o agua caliente, se revela tu foto o frase favorita.
					</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Quiero%20pedir%20una%20Taza%20M%C3%A1gica%20personalizada"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-coral-dark transition-all"
						>
							💬 Diseñar mi Taza Mágica
						</a>
					</div>
				</div>
			</div>

			{/* Especificaciones */}
			<div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
				<div className="rounded-2xl border border-border bg-surface p-6">
					<span className="text-3xl">☕</span>
					<h3 className="mt-2 font-bold text-ink">Efecto Térmico</h3>
					<p className="mt-1 text-xs text-muted">Reactivo a bebidas sobre 50°C</p>
				</div>
				<div className="rounded-2xl border border-border bg-surface p-6">
					<span className="text-3xl">🖼️</span>
					<h3 className="mt-2 font-bold text-ink">Foto 360° HD</h3>
					<p className="mt-1 text-xs text-muted">Abarca casi toda la superficie</p>
				</div>
				<div className="rounded-2xl border border-border bg-surface p-6">
					<span className="text-3xl">🎁</span>
					<h3 className="mt-2 font-bold text-ink">Caja Antichoque</h3>
					<p className="mt-1 text-xs text-muted">Lista para entregar a tu persona favorita</p>
				</div>
			</div>

			{/* Productos */}
			<div className="mt-12">
				<h2 className="font-display text-3xl font-extrabold text-ink mb-6">
					Los Mejores Modelos de Tazas Mágicas
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
