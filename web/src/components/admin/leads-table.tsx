"use client";

import { toCsv, downloadCsv } from "@/lib/csv";
import type { Lead } from "@/lib/types";

const fecha = (iso: string) =>
	new Date(iso).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Lima" });

export function LeadsTable({ leads }: { leads: Lead[] }) {
	const exportar = () => {
		const csv = toCsv(
			["Fecha", "Nombre", "WhatsApp", "Campaña"],
			leads.map((l) => [fecha(l.created_at), l.name, l.whatsapp, l.campaign_slug ?? ""]),
		);
		downloadCsv(`leads-axlsorios-${new Date().toISOString().slice(0, 10)}.csv`, csv);
	};

	return (
		<>
			<div className="mb-5 flex items-center justify-between gap-3">
				<p className="text-sm text-muted">{leads.length} lead(s) capturado(s)</p>
				{leads.length > 0 && (
					<button
						onClick={exportar}
						className="rounded-full border border-coral px-4 py-2 text-sm font-bold text-coral transition-colors hover:bg-coral hover:text-white"
					>
						⬇ Exportar a Excel (CSV)
					</button>
				)}
			</div>

			<div className="overflow-x-auto rounded-2xl border border-border bg-surface">
				<table className="w-full min-w-[560px] text-sm">
					<thead>
						<tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
							<th className="px-4 py-3 font-bold">Fecha</th>
							<th className="px-4 py-3 font-bold">Nombre</th>
							<th className="px-4 py-3 font-bold">WhatsApp</th>
							<th className="px-4 py-3 font-bold">Campaña</th>
						</tr>
					</thead>
					<tbody>
						{leads.length === 0 ? (
							<tr>
								<td colSpan={4} className="px-4 py-10 text-center text-muted">
									Aún no hay leads. Se capturan desde el formulario de la landing.
								</td>
							</tr>
						) : (
							leads.map((l) => (
								<tr key={l.id} className="border-b border-border/60 last:border-0">
									<td className="px-4 py-3 text-muted">{fecha(l.created_at)}</td>
									<td className="px-4 py-3 font-semibold text-ink">{l.name}</td>
									<td className="px-4 py-3">
										<a
											href={`https://wa.me/51${l.whatsapp.replace(/\D/g, "").replace(/^51/, "")}`}
											target="_blank"
											rel="noopener noreferrer"
											className="font-bold text-coral hover:text-coral-dark"
										>
											{l.whatsapp}
										</a>
									</td>
									<td className="px-4 py-3 text-muted">{l.campaign_slug ?? "—"}</td>
								</tr>
							))
						)}
					</tbody>
				</table>
			</div>
		</>
	);
}
