export const metadata = {
	title: "Términos y condiciones",
	description: "Condiciones de compra en Axlsorios.",
};

// NOTA: plantilla razonable pendiente de validación por la dueña del negocio.
export default function TerminosPage() {
	return (
		<main className="mx-auto max-w-3xl px-5 py-14">
			<h1 className="font-display text-4xl font-bold text-ink">Términos y condiciones</h1>
			<div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
				<h2 className="font-display text-2xl font-bold text-ink">1. Sobre la tienda</h2>
				<p>
					Axlsorios vende souvenirs personalizados (tazas, cuadros, lapiceros y artículos
					corporativos) con entrega en todo el Perú. Al hacer un pedido aceptas estos
					términos.
				</p>

				<h2 className="font-display text-2xl font-bold text-ink">2. Pedidos y pagos</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						Los pedidos se confirman y coordinan por <strong>WhatsApp</strong> después de
						registrarlos en la web.
					</li>
					<li>
						Aceptamos <strong>Yape/Plin</strong>, <strong>tarjeta</strong> (link de pago) y{" "}
						<strong>contraentrega</strong> (solo delivery en Lima).
					</li>
					<li>
						La producción de un producto personalizado inicia una vez confirmado el pago (salvo
						contraentrega).
					</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">3. Personalización</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						Eres responsable de que la foto y el texto que subes no infrinjan derechos de
						terceros.
					</li>
					<li>
						Revisa bien tu dedicatoria antes de confirmar: se imprime tal cual la escribiste.
					</li>
					<li>
						Si la foto subida tiene muy baja calidad, te contactaremos por WhatsApp antes de
						producir.
					</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">4. Precios</h2>
				<p>
					Los precios están en soles (S/) e incluyen los impuestos aplicables. El costo de
					envío se muestra antes de confirmar el pedido.
				</p>

				<h2 className="font-display text-2xl font-bold text-ink">5. Contacto</h2>
				<p>
					Para cualquier consulta o reclamo, escríbenos por WhatsApp al{" "}
					<strong>+51 906 482 963</strong>. También puedes consultar nuestra{" "}
					<a href="/envios" className="font-bold text-coral hover:text-coral-dark">
						política de envíos y devoluciones
					</a>
					.
				</p>

				<p className="text-sm text-muted">Última actualización: julio de 2026.</p>
			</div>
		</main>
	);
}
