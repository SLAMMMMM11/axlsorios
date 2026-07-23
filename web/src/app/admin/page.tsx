import { createClient } from "@/lib/supabase/server";
import { formatPEN } from "@/lib/types";

// Día en zona horaria de Perú (YYYY-MM-DD) para agrupar correctamente.
const limaDay = (d: string | Date) =>
	new Date(d).toLocaleDateString("en-CA", { timeZone: "America/Lima" });

const DAY_LABELS = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];

export default async function DashboardPage() {
	const supabase = await createClient();
	const [{ data: orders }, { data: items }, { data: products }] = await Promise.all([
		supabase.from("orders").select("total, status, created_at").order("created_at", { ascending: false }),
		supabase.from("order_items").select("product_name, qty"),
		supabase.from("products").select("name, stock, active").order("stock"),
	]);

	const lowStock = (products ?? []).filter((p) => p.active && p.stock < 10);
	const allOrders = orders ?? [];
	const today = limaDay(new Date());
	const now = new Date();
	const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

	const ventasHoy = allOrders
		.filter((o) => limaDay(o.created_at) === today)
		.reduce((s, o) => s + Number(o.total), 0);

	const pedidosMes = allOrders.filter((o) => limaDay(o.created_at).startsWith(monthKey));
	const ticketProm = pedidosMes.length
		? pedidosMes.reduce((s, o) => s + Number(o.total), 0) / pedidosMes.length
		: 0;
	const pendientes = allOrders.filter((o) => o.status === "pendiente").length;

	// Ventas por día — últimos 7 días
	const week: { label: string; total: number }[] = [];
	for (let i = 6; i >= 0; i--) {
		const d = new Date();
		d.setDate(d.getDate() - i);
		const key = limaDay(d);
		const total = allOrders
			.filter((o) => limaDay(o.created_at) === key)
			.reduce((s, o) => s + Number(o.total), 0);
		week.push({ label: DAY_LABELS[d.getDay()], total });
	}
	const maxWeek = Math.max(1, ...week.map((w) => w.total));

	// Top productos por unidades vendidas
	const topMap = new Map<string, number>();
	for (const it of items ?? []) topMap.set(it.product_name, (topMap.get(it.product_name) || 0) + it.qty);
	const top = [...topMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
	const maxTop = Math.max(1, ...top.map(([, n]) => n));

	const kpis = [
		{ label: "Ventas hoy", value: formatPEN(ventasHoy), delta: `${allOrders.filter((o) => limaDay(o.created_at) === today).length} pedidos hoy`, good: true },
		{ label: "Pedidos del mes", value: String(pedidosMes.length), delta: "este mes", good: true },
		{ label: "Ticket promedio", value: formatPEN(ticketProm), delta: "por pedido (mes)", good: true },
		{ label: "Pedidos pendientes", value: String(pendientes), delta: pendientes > 0 ? "requieren atención" : "todo al día", good: pendientes === 0 },
	];

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Dashboard</h1>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{kpis.map((k) => (
					<div key={k.label} className="rounded-2xl border border-border bg-surface p-5">
						<div className="text-sm font-semibold text-muted">{k.label}</div>
						<div className="mt-1 font-display text-3xl font-extrabold text-ink">{k.value}</div>
						<div className={`mt-1 text-xs font-bold ${k.good ? "text-[#3E7A3C]" : "text-coral"}`}>
							{k.delta}
						</div>
					</div>
				))}
			</div>

			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<div className="rounded-2xl border border-border bg-surface p-5">
					<h2 className="mb-4 text-lg font-bold text-ink">Ventas de la semana</h2>
					<div className="flex h-48 items-end justify-between gap-2">
						{week.map((w, i) => {
							const isMax = w.total === maxWeek && w.total > 0;
							return (
								<div key={i} className="flex flex-1 flex-col items-center gap-2">
									<div className="flex w-full flex-1 items-end">
										<div
											className="w-full rounded-t-md transition-all"
											style={{
												height: `${(w.total / maxWeek) * 100}%`,
												minHeight: w.total > 0 ? 4 : 0,
												background: isMax ? "var(--color-coral)" : "var(--color-gold)",
												opacity: isMax ? 1 : 0.35,
											}}
										/>
									</div>
									<span className="text-xs text-muted">{w.label}</span>
								</div>
							);
						})}
					</div>
				</div>

				<div className="rounded-2xl border border-border bg-surface p-5">
					<h2 className="mb-4 text-lg font-bold text-ink">Top productos</h2>
					{top.length === 0 ? (
						<p className="py-8 text-center text-sm text-muted">Aún no hay ventas registradas.</p>
					) : (
						<ul className="space-y-3">
							{top.map(([name, n]) => (
								<li key={name}>
									<div className="mb-1 flex justify-between text-sm">
										<span className="font-semibold text-ink">{name}</span>
										<span className="text-muted">{n} u.</span>
									</div>
									<div className="h-2 overflow-hidden rounded-full bg-cream">
										<div className="h-full rounded-full bg-coral" style={{ width: `${(n / maxTop) * 100}%` }} />
									</div>
								</li>
							))}
						</ul>
					)}
				</div>
			</div>

			{/* Alerta de stock bajo */}
			<div className="mt-6 rounded-2xl border border-border bg-surface p-5">
				<h2 className="mb-4 text-lg font-bold text-ink">
					⚠️ Stock bajo{lowStock.length > 0 ? ` (${lowStock.length})` : ""}
				</h2>
				{lowStock.length === 0 ? (
					<p className="py-4 text-sm text-muted">Todo el inventario está en buen nivel. 👍</p>
				) : (
					<ul className="flex flex-wrap gap-2">
						{lowStock.map((p) => (
							<li
								key={p.name}
								className="flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-bold"
								style={
									p.stock === 0
										? { background: "#F7DEE1", color: "#B94A57" }
										: { background: "#FCEFD8", color: "#9A6A1A" }
								}
							>
								{p.name}
								<span className="rounded-full bg-white/60 px-2 text-xs">
									{p.stock === 0 ? "agotado" : `${p.stock} u.`}
								</span>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	);
}
