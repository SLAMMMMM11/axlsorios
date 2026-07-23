import Link from "next/link";
import { getFavoriteProducts } from "@/lib/account";
import { ProductCard } from "@/components/product-card";

export const metadata = { title: "Mis favoritos" };

export default async function FavoritosPage() {
	const products = await getFavoriteProducts();

	if (products.length === 0) {
		return (
			<div className="rounded-2xl border border-border bg-surface p-10 text-center">
				<div className="mb-3 text-4xl">♥</div>
				<h2 className="mb-1 font-display text-xl font-bold text-ink">Tu lista está vacía</h2>
				<p className="mb-5 text-sm text-muted">
					Toca el corazón en cualquier producto para guardarlo aquí.
				</p>
				<Link
					href="/#catalogo"
					className="inline-block rounded-full bg-coral px-6 py-3 text-sm font-bold text-white hover:bg-coral-dark"
				>
					Ver catálogo
				</Link>
			</div>
		);
	}

	return (
		<div>
			<h2 className="mb-5 font-display text-xl font-bold text-ink">Favoritos</h2>
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{products.map((p) => (
					<ProductCard key={p.id} product={p} />
				))}
			</div>
		</div>
	);
}
