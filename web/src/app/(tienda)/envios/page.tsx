export const metadata = {
	title: "Envíos y devoluciones",
	description: "Tiempos y costos de envío, y política de devoluciones de Axlsorios.",
};

// NOTA: plantilla razonable pendiente de validación por la dueña del negocio
// (tiempos de producción y entrega referenciales).
export default function EnviosPage() {
	return (
		<main className="mx-auto max-w-3xl px-5 py-14">
			<h1 className="font-display text-4xl font-bold text-ink">Envíos y devoluciones</h1>
			<div className="mt-8 space-y-6 leading-relaxed text-ink-soft">
				<h2 className="font-display text-2xl font-bold text-ink">Envíos</h2>
				<div className="overflow-x-auto">
					<table className="w-full min-w-[480px] rounded-xl border border-border text-sm">
						<thead>
							<tr className="border-b border-border bg-surface text-left">
								<th className="px-4 py-3 font-bold">Modalidad</th>
								<th className="px-4 py-3 font-bold">Costo</th>
								<th className="px-4 py-3 font-bold">Tiempo referencial</th>
							</tr>
						</thead>
						<tbody>
							<tr className="border-b border-border/60">
								<td className="px-4 py-3">Delivery en Lima</td>
								<td className="px-4 py-3 font-bold">S/ 10</td>
								<td className="px-4 py-3">2 a 4 días hábiles</td>
							</tr>
							<tr className="border-b border-border/60">
								<td className="px-4 py-3">Envío a provincia (Olva / Shalom)</td>
								<td className="px-4 py-3 font-bold">S/ 15</td>
								<td className="px-4 py-3">3 a 7 días hábiles</td>
							</tr>
							<tr>
								<td className="px-4 py-3">Recojo en tienda</td>
								<td className="px-4 py-3 font-bold">Gratis</td>
								<td className="px-4 py-3">Coordinado por WhatsApp</td>
							</tr>
						</tbody>
					</table>
				</div>
				<p className="text-sm text-muted">
					Los productos personalizados requieren además un tiempo de producción que te
					confirmamos por WhatsApp al coordinar tu pedido.
				</p>

				<h2 className="font-display text-2xl font-bold text-ink">Devoluciones</h2>
				<ul className="list-disc space-y-2 pl-6">
					<li>
						<strong>Productos personalizados:</strong> al producirse a tu medida (con tu foto o
						dedicatoria), <strong>no admiten devolución</strong>, salvo defecto de fabricación
						o error nuestro en la personalización.
					</li>
					<li>
						<strong>Defecto o error nuestro:</strong> te lo reponemos sin costo. Escríbenos por
						WhatsApp dentro de los <strong>7 días</strong> de recibido, con fotos del producto.
					</li>
					<li>
						<strong>Productos no personalizados:</strong> aceptamos cambio dentro de los 7 días
						si el producto está sin uso y en su empaque original (el costo de envío del cambio
						corre por cuenta del cliente).
					</li>
				</ul>

				<h2 className="font-display text-2xl font-bold text-ink">¿Dudas?</h2>
				<p>
					Escríbenos por WhatsApp al <strong>+51 906 482 963</strong> y te ayudamos.
				</p>

				<p className="text-sm text-muted">Última actualización: julio de 2026.</p>
			</div>
		</main>
	);
}
