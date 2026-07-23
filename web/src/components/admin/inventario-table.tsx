"use client";

import { useState, useTransition } from "react";
import { setStock } from "@/app/admin/actions";
import type { Product } from "@/lib/types";

type Row = Product & { categoryName: string };

function statusBadge(stock: number) {
	if (stock === 0) return { label: "Agotado", bg: "#F7DEE1", text: "#B94A57" };
	if (stock < 10) return { label: "Stock bajo", bg: "#FCEFD8", text: "#9A6A1A" };
	return { label: "OK", bg: "#E4EFE0", text: "#3E7A3C" };
}

export function InventarioTable({ initial }: { initial: Row[] }) {
	const [rows, setRows] = useState(initial);
	const [, startTransition] = useTransition();

	const adjust = (id: string, next: number) => {
		const safe = Math.max(0, next);
		setRows((prev) => prev.map((r) => (r.id === id ? { ...r, stock: safe } : r)));
		startTransition(() => {
			setStock(id, safe);
		});
	};

	return (
		<div className="overflow-x-auto rounded-2xl border border-border bg-surface">
			<table className="w-full min-w-[600px] text-sm">
				<thead>
					<tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
						<th className="px-4 py-3 font-bold">Producto</th>
						<th className="px-4 py-3 font-bold">Categoría</th>
						<th className="px-4 py-3 font-bold">Stock</th>
						<th className="px-4 py-3 font-bold">Estado</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((p) => {
						const badge = statusBadge(p.stock);
						return (
							<tr key={p.id} className="border-b border-border/60 last:border-0">
								<td className="px-4 py-3 font-semibold text-ink">{p.name}</td>
								<td className="px-4 py-3 capitalize text-muted">{p.categoryName}</td>
								<td className="px-4 py-3">
									<div className="flex items-center gap-2">
										<button
											onClick={() => adjust(p.id, p.stock - 1)}
											className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink hover:border-coral"
										>
											−
										</button>
										<span className="w-10 text-center font-bold text-ink">{p.stock}</span>
										<button
											onClick={() => adjust(p.id, p.stock + 1)}
											className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-ink hover:border-coral"
										>
											+
										</button>
									</div>
								</td>
								<td className="px-4 py-3">
									<span
										className="rounded-full px-3 py-1 text-xs font-bold"
										style={{ background: badge.bg, color: badge.text }}
									>
										{badge.label}
									</span>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}
