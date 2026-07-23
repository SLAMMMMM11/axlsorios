"use client";

import { useEffect, useState } from "react";
import { getOrderItems } from "@/app/admin/actions";
import { formatPEN, type OrderItem } from "@/lib/types";

export function OrderDetailModal({
	orderId,
	orderNumber,
	onClose,
}: {
	orderId: string;
	orderNumber: string;
	onClose: () => void;
}) {
	const [items, setItems] = useState<OrderItem[] | null>(null);

	useEffect(() => {
		getOrderItems(orderId).then((res) => setItems(res.ok ? (res.items as OrderItem[]) : []));
	}, [orderId]);

	return (
		<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
			<div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
				<div className="mb-5 flex items-center justify-between">
					<h3 className="font-display text-xl font-bold text-ink">Pedido {orderNumber}</h3>
					<button onClick={onClose} className="text-2xl text-muted hover:text-ink">
						×
					</button>
				</div>

				{items === null ? (
					<p className="py-8 text-center text-muted">Cargando…</p>
				) : items.length === 0 ? (
					<p className="py-8 text-center text-muted">Sin productos.</p>
				) : (
					<ul className="space-y-4">
						{items.map((it) => (
							<li key={it.id} className="flex gap-3 rounded-xl border border-border p-3">
								{it.custom_image_url && (
									// eslint-disable-next-line @next/next/no-img-element
									<img
										src={it.custom_image_url}
										alt=""
										className="h-20 w-20 shrink-0 rounded-lg object-cover"
									/>
								)}
								<div className="flex-1">
									<div className="flex justify-between gap-2">
										<span className="font-bold text-ink">
											{it.qty}× {it.product_name}
										</span>
										<span className="font-bold text-coral">{formatPEN(Number(it.line_total))}</span>
									</div>
									{it.custom_text && (
										<div className="mt-1 rounded-lg bg-[#FBF6F1] px-3 py-2 text-sm text-ink">
											✏️ <span className="font-semibold">Dedicatoria:</span> “{it.custom_text}”
										</div>
									)}
									{it.custom_image_url && (
										<a
											href={it.custom_image_url}
											target="_blank"
											rel="noopener noreferrer"
											className="mt-1 inline-block text-xs font-bold text-coral hover:text-coral-dark"
										>
											📷 Ver / descargar foto del cliente
										</a>
									)}
									{!it.custom_text && !it.custom_image_url && (
										<div className="mt-1 text-xs text-muted">Sin personalización</div>
									)}
								</div>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}
