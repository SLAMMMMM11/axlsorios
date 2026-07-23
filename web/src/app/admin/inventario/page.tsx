import { createClient } from "@/lib/supabase/server";
import { InventarioTable } from "@/components/admin/inventario-table";
import type { Category, Product } from "@/lib/types";

export default async function InventarioPage() {
	const supabase = await createClient();
	const [{ data: products }, { data: categories }] = await Promise.all([
		supabase.from("products").select("*").order("stock"),
		supabase.from("categories").select("*"),
	]);

	const catName = new Map((categories ?? []).map((c: Category) => [c.id, c.name]));
	const rows = ((products ?? []) as Product[]).map((p) => ({
		...p,
		categoryName: catName.get(p.category_id) ?? "—",
	}));

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Inventario</h1>
			<InventarioTable initial={rows} />
		</div>
	);
}
