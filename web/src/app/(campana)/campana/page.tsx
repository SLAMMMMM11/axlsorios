import Image from "next/image";
import Link from "next/link";
import { getActiveCampaign, getCategories, getProducts } from "@/lib/queries";
import { formatPEN } from "@/lib/types";
import { Countdown } from "@/components/landing/countdown";
import { LeadForm } from "@/components/landing/lead-form";
import { ProductImage } from "@/components/product-image";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata = {
	title: "Oferta de campaña — 20% de descuento",
	description:
		"Tazas, cuadros y lapiceros personalizados con 20% de descuento por tiempo limitado. Envío a todo el Perú.",
	openGraph: {
		title: "Axlsorios — 20% de descuento en regalos personalizados",
		description: "Oferta por tiempo limitado. Envío a todo el Perú.",
	},
};

// TODO: headline/announcement podrían moverse a columnas de `campaigns`
// para que el cliente edite la campaña sin tocar código. El % ya viene de la BD.
const SUBHEADLINE =
	"Tazas, cuadros y lapiceros personalizados — listos para regalar en 48 horas en Lima.";
const ANNOUNCEMENT =
	"🎁 Envío gratis en Lima por compras desde S/ 80 · Oferta válida hasta agotar stock";

const TESTIMONIALS = [
	{ quote: "Pedí una taza con dedicatoria para mi mamá y llegó antes de lo prometido. Calidad increíble.", author: "Fiorella M., Lima" },
	{ quote: "Compramos 50 lapiceros grabados para el equipo, quedaron encantados.", author: "Renzo Delta SAC" },
	{ quote: "El cuadro familiar quedó hermoso, superó mis expectativas.", author: "Katherine V., Arequipa" },
];

export default async function CampanaPage() {
	const [campaign, products, categories] = await Promise.all([
		getActiveCampaign(),
		getProducts(),
		getCategories(),
	]);

	const catById = new Map(categories.map((c) => [c.id, c]));
	const code = campaign?.discount_code ?? "AMIGOS20";
	const DISCOUNT_PERCENT = campaign?.discount_percent ?? 20;
	const HEADLINE = `${DISCOUNT_PERCENT}% de descuento en regalos con dedicatoria`;
	const promo = products.filter((p) => p.featured).slice(0, 3);
	const ribbon = [...TESTIMONIALS, ...TESTIMONIALS]; // duplicado para loop continuo

	return (
		<div className="min-h-screen bg-cream text-ink-soft">
			{/* Top bar */}
			<div className="bg-dark px-4 py-2.5 text-center text-[13px] font-bold text-[#F4EDE7]">
				{ANNOUNCEMENT}
			</div>

			{/* Header */}
			<header className="mx-auto flex max-w-[1100px] items-center justify-between px-8 py-5">
				<Link href="/" className="flex items-center gap-2.5">
					<Image src="/logo.png" alt="Axlsorios" width={40} height={40} className="rounded-full" />
					<span className="font-display text-xl font-bold text-coral">axlsorios</span>
				</Link>
				<a
					href="#pedir"
					className="rounded-xl bg-coral px-5 py-3 text-sm font-extrabold text-white shadow-[0_8px_18px_rgba(217,99,107,0.25)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark"
				>
					Aprovechar oferta
				</a>
			</header>

			{/* Hero */}
			<section className="mx-auto max-w-[1100px] px-8 pb-16 pt-10 text-center">
				<span className="inline-block whitespace-nowrap rounded-full border border-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold-text">
					{campaign?.name ?? "Campaña especial"}
				</span>
				<h1 className="mx-auto mt-5 max-w-3xl font-display text-[48px] font-bold leading-[1.15] text-ink">
					{HEADLINE}
				</h1>
				<p className="mx-auto mb-8 mt-4 max-w-xl text-lg leading-relaxed text-muted">
					{SUBHEADLINE}
				</p>

				{campaign?.ends_at ? (
					<Countdown endsAt={campaign.ends_at} />
				) : (
					<p className="mb-9 text-sm text-muted">Oferta por tiempo limitado.</p>
				)}

				<a
					href="#pedir"
					className="inline-block rounded-xl bg-coral px-8 py-4 text-base font-extrabold text-white shadow-[0_10px_24px_rgba(217,99,107,0.3)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark"
				>
					Quiero mi {DISCOUNT_PERCENT}% de descuento
				</a>
				<div className="mt-3.5 text-[13px] font-bold text-muted">
					Usa el código <span className="text-coral-dark">{code}</span> al pagar por WhatsApp
				</div>
			</section>

			{/* Productos en promo */}
			{promo.length > 0 && (
				<section className="mx-auto max-w-[1100px] px-8 pb-[72px]">
					<div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(260px,1fr))]">
						{promo.map((p) => {
							const cat = catById.get(p.category_id);
							const promoPrice = Number(p.price) * (1 - DISCOUNT_PERCENT / 100);
							return (
								<div
									key={p.id}
									className="flex flex-col gap-3.5 rounded-[18px] border border-border bg-surface p-[18px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_rgba(46,42,46,0.1)]"
								>
									<div className="relative aspect-square overflow-hidden rounded-2xl">
										<ProductImage product={p} category={cat} emojiSize="text-4xl" />
										<span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-coral px-2.5 py-1 text-[11px] font-extrabold text-white">
											-{DISCOUNT_PERCENT}%
										</span>
									</div>
									<div>
										<div className="mb-1.5 font-bold text-ink">{p.name}</div>
										<div className="flex items-baseline gap-2">
											<span className="text-lg font-extrabold text-coral">
												{formatPEN(promoPrice)}
											</span>
											<span className="text-sm text-[#A79E97] line-through">
												{formatPEN(Number(p.price))}
											</span>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</section>
			)}

			{/* Prueba social — ribbon auto-scroll */}
			<section className="border-y border-border bg-surface">
				<div className="mx-auto max-w-[1100px] py-14">
					<div className="mb-7 text-center text-[15px] font-extrabold uppercase tracking-wide text-muted">
						+2,500 clientes felices en todo el Perú
					</div>
					<div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
						<div className="flex w-max gap-5 [animation:marquee_28s_linear_infinite] hover:[animation-play-state:paused]">
							{ribbon.map((t, i) => (
								<div
									key={i}
									className="w-[300px] flex-shrink-0 rounded-2xl bg-cream p-5 text-left"
								>
									<div className="mb-2.5 text-sm text-coral">★★★★★</div>
									<p className="mb-3.5 text-sm leading-relaxed text-[#4A5060]">{t.quote}</p>
									<div className="text-[13px] font-extrabold text-ink">{t.author}</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* Formulario de leads */}
			<section id="pedir" className="mx-auto max-w-[620px] px-8 py-[72px] text-center">
				<h2 className="mb-3 font-display text-3xl font-bold text-ink">Reserva tu descuento</h2>
				<p className="mb-7 text-muted">
					Déjanos tu WhatsApp y te contactamos para armar tu pedido con {DISCOUNT_PERCENT}% off.
				</p>
				<LeadForm campaignSlug={campaign?.slug ?? null} />
			</section>

			{/* Footer */}
			<footer className="bg-dark px-4 py-7 text-center text-[13px] text-[#C9C1BB]">
				© {new Date().getFullYear()} Axlsorios · Souvenirs · Arte · Estilo
			</footer>

			<WhatsAppButton />
		</div>
	);
}
