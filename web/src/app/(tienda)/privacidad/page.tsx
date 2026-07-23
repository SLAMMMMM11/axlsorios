export const metadata = {
	title: "Política de privacidad",
	description: "Cómo Axlsorios trata tus datos personales.",
};

// NOTA: plantilla razonable pendiente de validación por la dueña del negocio.
export default function PrivacidadPage() {
	return (
		<main className="mx-auto max-w-3xl px-5 py-14">
			<h1 className="font-display text-4xl font-bold text-ink">Política de privacidad</h1>
			<div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
				<p>
					En <strong>Axlsorios</strong> respetamos tu privacidad. Esta política explica qué
					datos recopilamos y cómo los usamos, conforme a la Ley N.º 29733 — Ley de
					Protección de Datos Personales del Perú.
				</p>

				<h2 className="font-display text-2xl font-bold text-ink">¿Qué datos recopilamos?</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						<strong>Al hacer un pedido:</strong> tu nombre, teléfono/WhatsApp y dirección de
						entrega (cuando aplica).
					</li>
					<li>
						<strong>Al personalizar un producto:</strong> la foto y el texto que subes para tu
						diseño.
					</li>
					<li>
						<strong>Al dejarnos tus datos en una campaña:</strong> tu nombre y WhatsApp.
					</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">¿Para qué los usamos?</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>Procesar y entregar tu pedido, y coordinar contigo por WhatsApp.</li>
					<li>Producir tu producto personalizado con la foto y texto que nos diste.</li>
					<li>Enviarte información de ofertas solo si nos dejaste tus datos para ello.</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">Lo que NO hacemos</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>No vendemos ni compartimos tus datos con terceros con fines comerciales.</li>
					<li>No usamos tus fotos para nada distinto a producir tu pedido.</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">Tus derechos</h2>
				<p>
					Puedes pedirnos acceder, corregir o eliminar tus datos (incluidas tus fotos)
					escribiéndonos por WhatsApp al <strong>+51 906 482 963</strong>. Atenderemos tu
					solicitud a la brevedad.
				</p>

				<p className="text-sm text-muted">Última actualización: julio de 2026.</p>
			</div>
		</main>
	);
}
