"use client";

import { useState } from "react";
import { saveProduct } from "@/app/admin/actions";
import type { Category, Product } from "@/lib/types";

const TAGS = ["", "Personalizable", "Set x2", "Nuevo", "Eco", "Mayoreo"];

export function ProductFormModal({
	product,
	categories,
	onClose,
	onSaved,
}: {
	product: Product | null;
	categories: Category[];
	onClose: () => void;
	onSaved: () => void;
}) {
	const [preview, setPreview] = useState<string | null>(product?.image_url ?? null);
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
		const f = e.target.files?.[0];
		if (f) setPreview(URL.createObjectURL(f));
	};

	const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitting(true);
		setError(null);
		const fd = new FormData(e.currentTarget);
		const res = await saveProduct(fd);
		setSubmitting(false);
		if (res.ok) onSaved();
		else setError(res.error ?? "No se pudo guardar.");
	};

	const field = "w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral";
	const label = "mb-1 block text-sm font-bold text-ink";

	return (
		<div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
			<form
				onSubmit={onSubmit}
				className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
			>
				<input type="hidden" name="id" defaultValue={product?.id ?? ""} />
				<input type="hidden" name="current_image_url" defaultValue={product?.image_url ?? ""} />

				<div className="mb-5 flex items-center justify-between">
					<h3 className="font-display text-xl font-bold text-ink">
						{product ? "Editar producto" : "Nuevo producto"}
					</h3>
					<button type="button" onClick={onClose} className="text-2xl text-muted hover:text-ink">
						×
					</button>
				</div>

				<div className="space-y-4">
					{/* Imagen */}
					<div>
						<label className={label}>Imagen</label>
						<div className="flex items-center gap-4">
							<div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-cream">
								{preview ? (
									// eslint-disable-next-line @next/next/no-img-element
									<img src={preview} alt="" className="h-full w-full object-cover" />
								) : (
									<div className="flex h-full w-full items-center justify-center text-2xl">🖼️</div>
								)}
							</div>
							<input
								type="file"
								name="image"
								accept="image/*"
								onChange={onFile}
								className="text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-coral file:px-3 file:py-2 file:text-xs file:font-bold file:text-white"
							/>
						</div>
						<p className="mt-1 text-xs text-muted">Si no subes una, se usa el ícono de categoría. Máx 5MB.</p>
					</div>

					<div>
						<label className={label}>Nombre *</label>
						<input name="name" defaultValue={product?.name ?? ""} className={field} required />
					</div>

					<div className="grid grid-cols-2 gap-3">
						<div>
							<label className={label}>Categoría *</label>
							<select name="category_id" defaultValue={product?.category_id ?? ""} className={field} required>
								<option value="" disabled>
									Elegir…
								</option>
								{categories.map((c) => (
									<option key={c.id} value={c.id}>
										{c.name}
									</option>
								))}
							</select>
						</div>
						<div>
							<label className={label}>Etiqueta</label>
							<select name="tag" defaultValue={product?.tag ?? ""} className={field}>
								{TAGS.map((t) => (
									<option key={t} value={t}>
										{t || "(ninguna)"}
									</option>
								))}
							</select>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-3">
						<div>
							<label className={label}>Precio (S/) *</label>
							<input
								name="price"
								type="number"
								step="0.01"
								min="0"
								defaultValue={product ? Number(product.price) : ""}
								className={field}
								required
							/>
						</div>
						<div>
							<label className={label}>Stock *</label>
							<input
								name="stock"
								type="number"
								min="0"
								defaultValue={product ? product.stock : 0}
								className={field}
								required
							/>
						</div>
					</div>

					<div>
						<label className={label}>Descripción</label>
						<textarea
							name="description"
							defaultValue={product?.description ?? ""}
							rows={3}
							className={field}
						/>
					</div>

					<div className="flex gap-6">
						<label className="flex items-center gap-2 text-sm font-semibold text-ink">
							<input
								type="checkbox"
								name="active"
								defaultChecked={product ? product.active : true}
								className="accent-coral"
							/>
							Activo (visible en la tienda)
						</label>
						<label className="flex items-center gap-2 text-sm font-semibold text-ink">
							<input
								type="checkbox"
								name="featured"
								defaultChecked={product?.featured ?? false}
								className="accent-coral"
							/>
							Destacado
						</label>
					</div>
					<label className="flex items-center gap-2 text-sm font-semibold text-ink">
						<input
							type="checkbox"
							name="customizable"
							defaultChecked={product ? product.customizable : true}
							className="accent-coral"
						/>
						Personalizable (permite subir foto + dedicatoria)
					</label>

					{error && <p className="rounded-xl bg-coral-tint px-4 py-3 text-sm text-coral-dark">{error}</p>}

					<div className="flex gap-3 pt-2">
						<button
							type="button"
							onClick={onClose}
							className="flex-1 rounded-xl border border-border py-3 font-bold text-ink hover:bg-cream"
						>
							Cancelar
						</button>
						<button
							type="submit"
							disabled={submitting}
							className="flex-1 rounded-xl bg-coral py-3 font-extrabold text-white hover:bg-coral-dark disabled:opacity-60"
						>
							{submitting ? "Guardando…" : "Guardar"}
						</button>
					</div>
				</div>
			</form>
		</div>
	);
}
