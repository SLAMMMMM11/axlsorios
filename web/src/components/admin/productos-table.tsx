"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteProduct, toggleProductActive } from "@/app/admin/actions";
import { ProductFormModal } from "./product-form-modal";
import { formatPEN, type Category, type Product } from "@/lib/types";

type Row = Product & { categoryName: string };

export function ProductosTable({
	initial,
	categories,
}: {
	initial: Row[];
	categories: Category[];
}) {
	const router = useRouter();
	const [rows, setRows] = useState(initial);
	const [, startTransition] = useTransition();
	// { product } donde product=null => crear
	const [modal, setModal] = useState<{ product: Product | null } | null>(null);

	// Re-sincroniza cuando el servidor manda datos nuevos (tras refresh)
	useEffect(() => setRows(initial), [initial]);

	const toggle = (id: string, active: boolean) => {
		setRows((prev) => prev.map((r) => (r.id === id ? { ...r, active } : r)));
		startTransition(() => {
			toggleProductActive(id, active);
		});
	};

	const remove = async (r: Row) => {
		if (!confirm(`¿Eliminar "${r.name}"? Esto no se puede deshacer.`)) return;
		const res = await deleteProduct(r.id);
		if (!res.ok) alert(res.error);
		else router.refresh();
	};

	const stockColor = (stock: number) =>
		stock === 0 ? "text-coral" : stock < 10 ? "text-gold-text" : "text-ink";

	return (
		<>
			<div className="mb-5 flex justify-end">
				<button
					onClick={() => setModal({ product: null })}
					className="rounded-full bg-coral px-5 py-2.5 text-sm font-bold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-colors hover:bg-coral-dark"
				>
					+ Nuevo producto
				</button>
			</div>

			<div className="overflow-x-auto rounded-2xl border border-border bg-surface">
				<table className="w-full min-w-[720px] text-sm">
					<thead>
						<tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
							<th className="px-4 py-3 font-bold">Producto</th>
							<th className="px-4 py-3 font-bold">Categoría</th>
							<th className="px-4 py-3 font-bold">Precio</th>
							<th className="px-4 py-3 font-bold">Stock</th>
							<th className="px-4 py-3 font-bold">Activo</th>
							<th className="px-4 py-3 font-bold">Acciones</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((p) => (
							<tr key={p.id} className="border-b border-border/60 last:border-0">
								<td className="px-4 py-3 font-semibold text-ink">{p.name}</td>
								<td className="px-4 py-3 capitalize text-muted">{p.categoryName}</td>
								<td className="px-4 py-3 font-bold text-ink">{formatPEN(Number(p.price))}</td>
								<td className={`px-4 py-3 font-bold ${stockColor(p.stock)}`}>{p.stock}</td>
								<td className="px-4 py-3">
									<button
										role="switch"
										aria-checked={p.active}
										onClick={() => toggle(p.id, !p.active)}
										className={`relative h-6 w-11 rounded-full transition-colors ${
											p.active ? "bg-coral" : "bg-border"
										}`}
									>
										<span
											className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
												p.active ? "translate-x-5" : "translate-x-0"
											}`}
										/>
									</button>
								</td>
								<td className="px-4 py-3">
									<div className="flex gap-3 text-sm font-bold">
										<button
											onClick={() => setModal({ product: p })}
											className="text-coral hover:text-coral-dark"
										>
											Editar
										</button>
										<button onClick={() => remove(p)} className="text-muted hover:text-coral">
											Eliminar
										</button>
									</div>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{modal && (
				<ProductFormModal
					product={modal.product}
					categories={categories}
					onClose={() => setModal(null)}
					onSaved={() => {
						setModal(null);
						router.refresh();
					}}
				/>
			)}
		</>
	);
}
