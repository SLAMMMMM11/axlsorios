"use client";

import { useStore } from "@/components/store-provider";

type ReorderItem = {
	productId: string;
	qty: number;
	customText: string | null;
	customImageUrl: string | null;
};

export function ReorderButton({ items }: { items: ReorderItem[] }) {
	const { addLine, openCart, products } = useStore();
	const activeIds = new Set(products.map((p) => p.id));
	const available = items.filter((i) => activeIds.has(i.productId));

	if (available.length === 0) return null;

	const reorder = () => {
		for (const it of available) {
			addLine({
				productId: it.productId,
				qty: it.qty,
				customText: it.customText,
				customImageUrl: it.customImageUrl,
			});
		}
		openCart();
	};

	return (
		<button
			onClick={reorder}
			className="rounded-full border border-coral px-4 py-2 text-sm font-bold text-coral transition-colors hover:bg-coral hover:text-white"
		>
			Volver a pedir
		</button>
	);
}
