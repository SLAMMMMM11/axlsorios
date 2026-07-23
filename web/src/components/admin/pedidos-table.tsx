"use client";

import { useState, useTransition } from "react";
import { changeOrderStatus } from "@/app/admin/actions";
import { OrderDetailModal } from "./order-detail-modal";
import { toCsv, downloadCsv } from "@/lib/csv";
import { formatPEN, type Order, type OrderStatus } from "@/lib/types";

const DELIVERY_LABEL: Record<string, string> = {
	lima: "Delivery Lima",
	provincia: "Envío provincia",
	recojo: "Recojo en tienda",
};

const STATUS_STYLE: Record<OrderStatus, { bg: string; text: string; label: string }> = {
	pendiente: { bg: "#FCEFD8", text: "#9A6A1A", label: "Pendiente" },
	enviado: { bg: "#E3E9F7", text: "#3B5AA6", label: "Enviado" },
	entregado: { bg: "#E4EFE0", text: "#3E7A3C", label: "Entregado" },
	cancelado: { bg: "#F7DEE1", text: "#B94A57", label: "Cancelado" },
};

const PAYMENT_LABEL: Record<string, string> = {
	yape: "Yape / Plin",
	tarjeta: "Tarjeta",
	contraentrega: "Contraentrega",
};

const FILTERS: { value: "todos" | OrderStatus; label: string }[] = [
	{ value: "todos", label: "Todos" },
	{ value: "pendiente", label: "Pendiente" },
	{ value: "enviado", label: "Enviado" },
	{ value: "entregado", label: "Entregado" },
];

export function PedidosTable({ initialOrders }: { initialOrders: Order[] }) {
	const [orders, setOrders] = useState(initialOrders);
	const [filter, setFilter] = useState<"todos" | OrderStatus>("todos");
	const [detail, setDetail] = useState<{ id: string; order_number: string } | null>(null);
	const [, startTransition] = useTransition();

	const visible = filter === "todos" ? orders : orders.filter((o) => o.status === filter);

	const onChange = (id: string, status: OrderStatus) => {
		setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
		startTransition(() => {
			changeOrderStatus(id, status);
		});
	};

	const exportar = () => {
		const fecha = (iso: string) =>
			new Date(iso).toLocaleString("es-PE", { dateStyle: "short", timeStyle: "short", timeZone: "America/Lima" });
		const csv = toCsv(
			["Pedido", "Fecha", "Cliente", "WhatsApp", "Entrega", "Dirección", "Pago", "Subtotal", "Descuento", "Envío", "Total", "Estado"],
			visible.map((o) => [
				o.order_number,
				fecha(o.created_at),
				o.customer_name,
				o.phone,
				DELIVERY_LABEL[o.delivery_type] ?? o.delivery_type,
				o.address ?? "",
				o.payment_method,
				Number(o.subtotal).toFixed(2),
				Number(o.discount).toFixed(2),
				Number(o.shipping).toFixed(2),
				Number(o.total).toFixed(2),
				o.status,
			]),
		);
		downloadCsv(`pedidos-axlsorios-${new Date().toISOString().slice(0, 10)}.csv`, csv);
	};

	return (
		<>
			<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-wrap gap-2">
					{FILTERS.map((f) => (
						<button
							key={f.value}
							onClick={() => setFilter(f.value)}
							className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
								filter === f.value
									? "bg-coral text-white"
									: "border border-border bg-white text-ink hover:border-coral"
							}`}
						>
							{f.label}
						</button>
					))}
				</div>
				{visible.length > 0 && (
					<button
						onClick={exportar}
						className="rounded-full border border-coral px-4 py-2 text-sm font-bold text-coral transition-colors hover:bg-coral hover:text-white"
					>
						⬇ Exportar a Excel (CSV)
					</button>
				)}
			</div>

			<div className="overflow-x-auto rounded-2xl border border-border bg-surface">
				<table className="w-full min-w-[720px] text-sm">
					<thead>
						<tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
							<th className="px-4 py-3 font-bold">Pedido</th>
							<th className="px-4 py-3 font-bold">Cliente</th>
							<th className="px-4 py-3 font-bold">Pago</th>
							<th className="px-4 py-3 font-bold">Total</th>
							<th className="px-4 py-3 font-bold">Fecha</th>
							<th className="px-4 py-3 font-bold">Estado</th>
						</tr>
					</thead>
					<tbody>
						{visible.length === 0 ? (
							<tr>
								<td colSpan={6} className="px-4 py-10 text-center text-muted">
									No hay pedidos {filter !== "todos" ? `en estado "${filter}"` : "todavía"}.
								</td>
							</tr>
						) : (
							visible.map((o) => {
								const st = STATUS_STYLE[o.status];
								return (
									<tr key={o.id} className="border-b border-border/60 last:border-0">
										<td className="px-4 py-3">
											<button
												onClick={() => setDetail({ id: o.id, order_number: o.order_number })}
												className="font-bold text-coral hover:text-coral-dark hover:underline"
											>
												{o.order_number}
											</button>
										</td>
										<td className="px-4 py-3">
											<div className="font-semibold text-ink">{o.customer_name}</div>
											<div className="text-xs text-muted">{o.phone}</div>
										</td>
										<td className="px-4 py-3 text-muted">{PAYMENT_LABEL[o.payment_method]}</td>
										<td className="px-4 py-3 font-bold text-ink">{formatPEN(Number(o.total))}</td>
										<td className="px-4 py-3 text-muted">
											{new Date(o.created_at).toLocaleDateString("es-PE", {
												day: "2-digit",
												month: "short",
												timeZone: "America/Lima",
											})}
										</td>
										<td className="px-4 py-3">
											<select
												value={o.status}
												onChange={(e) => onChange(o.id, e.target.value as OrderStatus)}
												className="rounded-full px-3 py-1.5 text-xs font-bold outline-none"
												style={{ background: st.bg, color: st.text }}
											>
												{Object.entries(STATUS_STYLE).map(([v, s]) => (
													<option key={v} value={v}>
														{s.label}
													</option>
												))}
											</select>
										</td>
									</tr>
								);
							})
						)}
					</tbody>
				</table>
			</div>

			{detail && (
				<OrderDetailModal
					orderId={detail.id}
					orderNumber={detail.order_number}
					onClose={() => setDetail(null)}
				/>
			)}
		</>
	);
}
