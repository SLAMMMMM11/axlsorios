import Link from "next/link";
import { getMyOrders } from "@/lib/account";
import { formatPEN, type OrderStatus } from "@/lib/types";
import { ReorderButton } from "@/components/account/reorder-button";

export const metadata = { title: "Mis pedidos" };

const STATUS_STYLE: Record<OrderStatus, { label: string; cls: string }> = {
	pendiente: { label: "Pendiente", cls: "bg-[#FBEED2] text-[#8A6D1B]" },
	enviado: { label: "Enviado", cls: "bg-[#DCE7F5] text-[#2C5A8A]" },
	entregado: { label: "Entregado", cls: "bg-[#DCEFDD] text-[#2E6B33]" },
	cancelado: { label: "Cancelado", cls: "bg-[#F1E1E1] text-[#8A3B3B]" },
};

function fecha(iso: string) {
	return new Date(iso).toLocaleDateString("es-PE", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});
}

export default async function PedidosPage() {
	const orders = await getMyOrders();

	if (orders.length === 0) {
		return (
			<div className="rounded-2xl border border-border bg-surface p-10 text-center">
				<div className="mb-3 text-4xl">🛍️</div>
				<h2 className="mb-1 font-display text-xl font-bold text-ink">Aún no tienes pedidos</h2>
				<p className="mb-5 text-sm text-muted">Cuando compres, aquí verás el historial y su estado.</p>
				<Link
					href="/#catalogo"
					className="inline-block rounded-full bg-coral px-6 py-3 text-sm font-bold text-white hover:bg-coral-dark"
				>
					Ver catálogo
				</Link>
			</div>
		);
	}

	return (
		<div className="space-y-5">
			{orders.map((o) => {
				const st = STATUS_STYLE[o.status];
				return (
					<div key={o.id} className="rounded-2xl border border-border bg-surface p-5">
						<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
							<div>
								<span className="font-bold text-ink">{o.order_number}</span>
								<span className="ml-3 text-sm text-muted">{fecha(o.created_at)}</span>
							</div>
							<span className={`rounded-full px-3 py-1 text-xs font-bold ${st.cls}`}>{st.label}</span>
						</div>

						<ul className="divide-y divide-border py-2">
							{o.items.map((it) => (
								<li key={it.id} className="flex items-start justify-between gap-3 py-2 text-sm">
									<div>
										<span className="font-semibold text-ink">
											{it.qty}× {it.product_name}
										</span>
										{it.custom_text && (
											<div className="text-xs text-muted">Dedicatoria: “{it.custom_text}”</div>
										)}
										{it.custom_image_url && (
											<a
												href={it.custom_image_url}
												target="_blank"
												rel="noopener noreferrer"
												className="text-xs font-semibold text-coral hover:underline"
											>
												Ver foto adjunta
											</a>
										)}
									</div>
									<span className="whitespace-nowrap text-muted">{formatPEN(Number(it.line_total))}</span>
								</li>
							))}
						</ul>

						<div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
							<div className="text-sm text-muted">
								Total <span className="text-base font-extrabold text-ink">{formatPEN(Number(o.total))}</span>
								{Number(o.discount) > 0 && (
									<span className="ml-2 text-xs text-coral">
										(desc. {o.discount_code} −{formatPEN(Number(o.discount))})
									</span>
								)}
							</div>
							<ReorderButton
								items={o.items.map((it) => ({
									productId: it.product_id,
									qty: it.qty,
									customText: it.custom_text,
									customImageUrl: it.custom_image_url,
								}))}
							/>
						</div>
					</div>
				);
			})}
		</div>
	);
}
