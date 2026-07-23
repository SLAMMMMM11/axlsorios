const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || "51906482963";
const MESSAGE = "¡Hola! 👋 Quiero más información sobre sus productos personalizados.";

// Botón flotante de WhatsApp — contacto/soporte en todas las páginas públicas.
export function WhatsAppButton() {
	return (
		<a
			href={`https://wa.me/${NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Escríbenos por WhatsApp"
			className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-transform hover:-translate-y-1 hover:scale-105"
		>
			<svg viewBox="0 0 32 32" className="h-8 w-8 fill-white" aria-hidden="true">
				<path d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4 29l7.3-2.3c1.9 1 4 1.6 6.2 1.6h.5c6.6 0 12-5.3 12-11.9C30 8.3 24.6 3 16 3zm5.9 16.9c-.3.8-1.5 1.5-2.4 1.7-.6.1-1.4.2-4.2-.9-3.5-1.5-5.8-5-6-5.3-.2-.3-1.4-1.9-1.4-3.6s.9-2.5 1.2-2.9c.3-.3.7-.4 1-.4h.7c.2 0 .5-.1.8.6.3.8 1.1 2.6 1.2 2.8.1.2.2.4 0 .7-.1.3-.2.4-.4.7l-.6.7c-.2.2-.4.4-.2.8.2.4 1 1.7 2.2 2.7 1.5 1.4 2.8 1.8 3.2 2 .4.2.6.2.9-.1.2-.3 1-1.2 1.3-1.6.3-.4.6-.3.9-.2.4.1 2.4 1.1 2.8 1.3.4.2.7.3.8.5.1.2.1 1-.2 1.9z" />
			</svg>
		</a>
	);
}
