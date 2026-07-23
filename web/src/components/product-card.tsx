"use client";

import Link from "next/link";
import { useStore } from "./store-provider";
import { ProductImage } from "./product-image";
import { FavoriteButton } from "./favorite-button";
import { formatPEN, type Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
	const { categories, productQty, addLine } = useStore();
	const category = categories.find((c) => c.id === product.category_id);
	const inCart = productQty(product.id);
	const agotado = product.stock === 0;

	return (
		<div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_42px_rgba(46,42,46,0.09)]">
			<Link href={`/producto/${product.slug}`} className="block">
				<div className="relative aspect-[4/3] overflow-hidden">
					<ProductImage product={product} category={category} />
					{product.tag && (
						<span className="absolute left-3 top-3 rounded-full bg-dark/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
							{product.tag}
						</span>
					)}
					{agotado && (
						<span className="absolute bottom-3 left-3 rounded-full bg-[#F7DEE1] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[#B94A57]">
							Agotado
						</span>
					)}
				</div>
			</Link>
			<FavoriteButton
				productId={product.id}
				size={18}
				className="absolute right-3 top-3 z-10 h-9 w-9 bg-white/85 text-ink shadow-sm backdrop-blur-sm hover:bg-white"
			/>
			<div className="flex flex-1 flex-col p-4">
				<Link href={`/producto/${product.slug}`}>
					<h3 className="mb-1 text-[17px] leading-snug font-bold text-ink transition-colors group-hover:text-coral">
						{product.name}
					</h3>
				</Link>
				<p className="mb-4 line-clamp-2 text-sm text-muted">{product.description}</p>
				<div className="mt-auto flex items-center justify-between gap-2">
					<span className="text-lg font-extrabold text-coral">
						{formatPEN(Number(product.price))}
					</span>
					{agotado ? (
						<span className="cursor-not-allowed rounded-full bg-muted/30 px-4 py-2 text-sm font-bold text-muted">
							Agotado
						</span>
					) : product.customizable ? (
						<Link
							href={`/producto/${product.slug}`}
							className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:bg-coral-dark hover:-translate-y-0.5"
						>
							Personalizar
						</Link>
					) : (
						<button
							onClick={() => addLine({ productId: product.id })}
							className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:bg-coral-dark hover:-translate-y-0.5"
						>
							{inCart > 0 ? `En carrito (${inCart})` : "Agregar"}
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
