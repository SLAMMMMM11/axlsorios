const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "51906482963";
// Correo del negocio (temporal, Gmail) hasta tener dominio propio.
const EMAIL = "Kellsarav.16@gmail.com";

const SOCIAL = [
	{ label: "Instagram", short: "IG", href: "https://www.instagram.com/axlsorios.ks/" },
	{ label: "TikTok", short: "TT", href: "https://www.tiktok.com/@axlsorios.ks" },
];

export function Footer() {
	return (
		<footer id="contacto" className="mt-20 bg-[#2E2A2E] text-[#C9C1BB]">
			<div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
				<div>
					<span className="font-display text-2xl font-bold text-coral">axlsorios</span>
					<p className="mt-3 text-sm leading-relaxed">
						Souvenirs personalizados: tazas, cuadros y lapiceros. Regalos únicos y
						merchandising corporativo con envío a todo el Perú.
					</p>
				</div>
				<div>
					<h4 className="mb-3 font-bold text-white">Contacto</h4>
					<ul className="space-y-2 text-sm">
						<li>
							📱 WhatsApp:{" "}
							<a
								href={`https://wa.me/${WHATSAPP}`}
								target="_blank"
								rel="noopener noreferrer"
								className="hover:text-white"
							>
								+51 906 482 963
							</a>
						</li>
						<li>
							✉️{" "}
							<a href={`mailto:${EMAIL}`} className="hover:text-white">
								{EMAIL}
							</a>
						</li>
						<li>📍 Lima, Perú</li>
					</ul>
				</div>
				<div>
					<h4 className="mb-3 font-bold text-white">Pagos y envíos</h4>
					<div className="flex flex-wrap gap-2 text-xs">
						{["Yape", "Plin", "Visa", "Mastercard", "Olva Courier", "Shalom"].map((b) => (
							<span key={b} className="rounded-full bg-[#3A3540] px-3 py-1 font-semibold">
								{b}
							</span>
						))}
					</div>
				</div>
				<div>
					<h4 className="mb-3 font-bold text-white">Síguenos</h4>
					<div className="flex gap-3">
						{SOCIAL.map((s) => (
							<a
								key={s.short}
								href={s.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={s.label}
								title={s.label}
								className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3A3540] text-xs font-bold text-white transition-colors hover:bg-coral"
							>
								{s.short}
							</a>
						))}
					</div>
				</div>
			</div>
			<div className="border-t border-white/10 py-5 text-center text-xs text-[#C9C1BB]/70">
				<div className="mb-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
					<a href="/privacidad" className="hover:text-white">
						Privacidad
					</a>
					<span aria-hidden="true">·</span>
					<a href="/terminos" className="hover:text-white">
						Términos y condiciones
					</a>
					<span aria-hidden="true">·</span>
					<a href="/envios" className="hover:text-white">
						Envíos y devoluciones
					</a>
				</div>
				© {new Date().getFullYear()} Axlsorios · Hecho en Perú
			</div>
		</footer>
	);
}
