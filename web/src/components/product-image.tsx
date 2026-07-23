import type { Category, Product } from "@/lib/types";

// Placeholder de imagen: caja con tinte de categoría + emoji + caption mono.
// Se usa mientras products.image_url sea null (aún no hay fotos reales).
export function ProductImage({
	product,
	category,
	className = "",
	emojiSize = "text-6xl",
}: {
	product: Product;
	category?: Category;
	className?: string;
	emojiSize?: string;
}) {
	if (product.image_url) {
		// eslint-disable-next-line @next/next/no-img-element
		return (
			<img
				src={product.image_url}
				alt={product.name}
				className={`h-full w-full object-cover ${className}`}
			/>
		);
	}
	const tint = category?.tint_color ?? "#F7DEE1";
	const emoji = category?.emoji ?? "🎁";
	return (
		<div
			className={`flex h-full w-full flex-col items-center justify-center gap-2 ${className}`}
			style={{ background: tint }}
		>
			<span className={emojiSize}>{emoji}</span>
			<span className="font-mono text-[11px] text-coral-dark/80">foto: producto</span>
		</div>
	);
}
