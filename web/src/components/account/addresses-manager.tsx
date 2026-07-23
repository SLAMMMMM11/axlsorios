"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteAddress, saveAddress } from "@/app/mi-cuenta/actions";
import type { Address, DeliveryType } from "@/lib/types";

const DELIVERY_LABEL: Record<DeliveryType, string> = {
	lima: "Delivery Lima",
	provincia: "Envío a provincia",
	recojo: "Recojo en tienda",
};

const empty = {
	id: null as string | null,
	label: "Casa",
	recipientName: "",
	phone: "",
	deliveryType: "lima" as DeliveryType,
	address: "",
	isDefault: false,
};

export function AddressesManager({ addresses }: { addresses: Address[] }) {
	const router = useRouter();
	const [form, setForm] = useState<typeof empty | null>(null);
	const [saving, setSaving] = useState(false);
	const [err, setErr] = useState<string | null>(null);

	const openNew = () => {
		setErr(null);
		setForm({ ...empty, isDefault: addresses.length === 0 });
	};

	const openEdit = (a: Address) => {
		setErr(null);
		setForm({
			id: a.id,
			label: a.label,
			recipientName: a.recipient_name,
			phone: a.phone,
			deliveryType: a.delivery_type,
			address: a.address,
			isDefault: a.is_default,
		});
	};

	const submit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!form) return;
		setSaving(true);
		setErr(null);
		const res = await saveAddress(form);
		setSaving(false);
		if (res.ok) {
			setForm(null);
			router.refresh();
		} else {
			setErr(res.error);
		}
	};

	const remove = async (id: string) => {
		await deleteAddress(id);
		router.refresh();
	};

	return (
		<div className="space-y-4">
			{addresses.map((a) => (
				<div
					key={a.id}
					className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-border bg-surface p-5"
				>
					<div className="min-w-0">
						<div className="flex items-center gap-2">
							<span className="font-bold text-ink">{a.label}</span>
							{a.is_default && (
								<span className="rounded-full bg-coral/10 px-2 py-0.5 text-[11px] font-bold text-coral">
									Predeterminada
								</span>
							)}
						</div>
						<div className="mt-1 text-sm text-ink">{a.recipient_name} · {a.phone}</div>
						<div className="text-sm text-muted">{DELIVERY_LABEL[a.delivery_type]}</div>
						<div className="text-sm text-muted">{a.address}</div>
					</div>
					<div className="flex gap-2">
						<button
							onClick={() => openEdit(a)}
							className="rounded-full border border-border px-3 py-1.5 text-sm font-bold text-ink hover:border-coral hover:text-coral"
						>
							Editar
						</button>
						<button
							onClick={() => remove(a.id)}
							className="rounded-full border border-border px-3 py-1.5 text-sm font-bold text-muted hover:border-coral hover:text-coral"
						>
							Eliminar
						</button>
					</div>
				</div>
			))}

			{form ? (
				<form onSubmit={submit} className="space-y-3 rounded-2xl border border-coral/40 bg-surface p-5">
					<div className="grid gap-3 sm:grid-cols-2">
						<div>
							<label className="mb-1 block text-sm font-bold text-ink">Etiqueta</label>
							<input
								value={form.label}
								onChange={(e) => setForm({ ...form, label: e.target.value })}
								className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
								placeholder="Casa, Trabajo…"
							/>
						</div>
						<div>
							<label className="mb-1 block text-sm font-bold text-ink">Tipo de entrega</label>
							<select
								value={form.deliveryType}
								onChange={(e) => setForm({ ...form, deliveryType: e.target.value as DeliveryType })}
								className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
							>
								<option value="lima">Delivery Lima</option>
								<option value="provincia">Envío a provincia</option>
								<option value="recojo">Recojo en tienda</option>
							</select>
						</div>
						<div>
							<label className="mb-1 block text-sm font-bold text-ink">Nombre de quien recibe</label>
							<input
								value={form.recipientName}
								onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
								required
								className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
							/>
						</div>
						<div>
							<label className="mb-1 block text-sm font-bold text-ink">Teléfono</label>
							<input
								value={form.phone}
								onChange={(e) => setForm({ ...form, phone: e.target.value })}
								className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
							/>
						</div>
					</div>
					<div>
						<label className="mb-1 block text-sm font-bold text-ink">
							Dirección {form.deliveryType === "provincia" && "/ agencia"}
						</label>
						<input
							value={form.address}
							onChange={(e) => setForm({ ...form, address: e.target.value })}
							required
							className="w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
							placeholder={form.deliveryType === "provincia" ? "Agencia Olva/Shalom + ciudad" : "Calle, número, distrito"}
						/>
					</div>
					<label className="flex items-center gap-2 text-sm text-ink">
						<input
							type="checkbox"
							checked={form.isDefault}
							onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
							className="h-4 w-4 accent-coral"
						/>
						Usar como predeterminada
					</label>
					{err && <p className="text-sm text-coral">{err}</p>}
					<div className="flex gap-2">
						<button
							type="submit"
							disabled={saving}
							className="rounded-xl bg-coral px-5 py-2.5 text-sm font-extrabold text-white hover:bg-coral-dark disabled:opacity-60"
						>
							{saving ? "Guardando…" : "Guardar dirección"}
						</button>
						<button
							type="button"
							onClick={() => setForm(null)}
							className="rounded-xl border border-border px-5 py-2.5 text-sm font-bold text-muted hover:border-coral"
						>
							Cancelar
						</button>
					</div>
				</form>
			) : (
				<button
					onClick={openNew}
					className="rounded-xl border border-dashed border-coral/50 px-5 py-3 text-sm font-bold text-coral hover:bg-coral/5"
				>
					+ Agregar dirección
				</button>
			)}
		</div>
	);
}
