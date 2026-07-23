"use client";

import { useStore } from "./store-provider";

// Corazón para guardar/quitar de favoritos. Si no hay sesión, el store redirige
// a /ingresar. Se usa en las tarjetas del catálogo y en el detalle.
export function FavoriteButton({
	productId,
	className = "",
	size = 20,
}: {
	productId: string;
	className?: string;
	size?: number;
}) {
	const { isFavorite, toggleFavorite } = useStore();
	const fav = isFavorite(productId);

	return (
		<button
			type="button"
			onClick={(e) => {
				e.preventDefault();
				e.stopPropagation();
				toggleFavorite(productId);
			}}
			aria-pressed={fav}
			aria-label={fav ? "Quitar de favoritos" : "Guardar en favoritos"}
			title={fav ? "Quitar de favoritos" : "Guardar en favoritos"}
			className={`flex items-center justify-center rounded-full transition-transform hover:scale-110 active:scale-95 ${className}`}
		>
			<svg
				width={size}
				height={size}
				viewBox="0 0 24 24"
				fill={fav ? "#D9636B" : "none"}
				stroke={fav ? "#D9636B" : "currentColor"}
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			>
				<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
			</svg>
		</button>
	);
}
