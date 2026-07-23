import { createClient } from "@/lib/supabase/server";
import { PedidosTable } from "@/components/admin/pedidos-table";
import type { Order } from "@/lib/types";

export default async function PedidosPage() {
	const supabase = await createClient();
	const { data } = await supabase
		.from("orders")
		.select("*")
		.order("created_at", { ascending: false });

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Pedidos</h1>
			<PedidosTable initialOrders={(data ?? []) as Order[]} />
		</div>
	);
}
