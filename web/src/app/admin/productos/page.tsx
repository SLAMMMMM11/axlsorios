import { createClient } from "@/lib/supabase/server";
import { ProductosTable } from "@/components/admin/productos-table";
import type { Category, Product } from "@/lib/types";

export default async function ProductosPage() {
	const supabase = await createClient();
	const [{ data: products }, { data: categories }] = await Promise.all([
		supabase.from("products").select("*").order("name"),
		supabase.from("categories").select("*"),
	]);

	const cats = (categories ?? []) as Category[];
	const catName = new Map(cats.map((c) => [c.id, c.name]));
	const rows = ((products ?? []) as Product[]).map((p) => ({
		...p,
		categoryName: catName.get(p.category_id) ?? "—",
	}));

	return (
		<div className="p-4 sm:p-8">
			<h1 className="mb-6 font-display text-3xl font-bold text-ink">Productos</h1>
			<ProductosTable initial={rows} categories={cats} />
		</div>
	);
}
