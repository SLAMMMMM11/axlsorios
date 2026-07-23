"use client";

import {
	createContext,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import type { Category, Product } from "@/lib/types";
import type { CheckoutDefaults } from "@/lib/account";
import { toggleFavorite as toggleFavoriteAction } from "@/app/mi-cuenta/actions";

// Cada línea del carrito tiene su propia personalización.
export type CartLineData = {
	lineId: string;
	productId: string;
	qty: number;
	customText: string | null;
	customImageUrl: string | null;
};

export type CartLine = {
	lineId: string;
	product: Product;
	qty: number;
	customText: string | null;
	customImageUrl: string | null;
	lineTotal: number;
};

type AddLineInput = {
	productId: string;
	qty?: number;
	customText?: string | null;
	customImageUrl?: string | null;
};

type StoreContextValue = {
	products: Product[];
	categories: Category[];
	categoryBySlug: Record<string, Category>;
	productBySlug: Record<string, Product>;
	// carrito
	cart: CartLineData[];
	cartLines: CartLine[];
	cartCount: number;
	subtotal: number;
	addLine: (input: AddLineInput) => void;
	incQty: (lineId: string) => void;
	decQty: (lineId: string) => void;
	removeLine: (lineId: string) => void;
	clearCart: () => void;
	productQty: (productId: string) => number;
	// favoritos
	isLoggedIn: boolean;
	favoriteCount: number;
	isFavorite: (productId: string) => boolean;
	toggleFavorite: (productId: string) => void;
	// checkout
	checkoutDefaults: CheckoutDefaults | null;
	// UI
	cartOpen: boolean;
	openCart: () => void;
	closeCart: () => void;
	checkoutOpen: boolean;
	openCheckout: () => void;
	closeCheckout: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "axlsorios_cart_v2";

function newLineId() {
	return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function StoreProvider({
	products,
	categories,
	favoriteIds = [],
	isLoggedIn = false,
	checkoutDefaults = null,
	children,
}: {
	products: Product[];
	categories: Category[];
	favoriteIds?: string[];
	isLoggedIn?: boolean;
	checkoutDefaults?: CheckoutDefaults | null;
	children: ReactNode;
}) {
	const router = useRouter();
	const [cart, setCart] = useState<CartLineData[]>([]);
	const [cartOpen, setCartOpen] = useState(false);
	const [checkoutOpen, setCheckoutOpen] = useState(false);
	const [hydrated, setHydrated] = useState(false);
	const [favorites, setFavorites] = useState<Set<string>>(() => new Set(favoriteIds));

	useEffect(() => {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) setCart(JSON.parse(raw));
		} catch {}
		setHydrated(true);
	}, []);

	useEffect(() => {
		if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
	}, [cart, hydrated]);

	const productById = useMemo(() => {
		const m: Record<string, Product> = {};
		for (const p of products) m[p.id] = p;
		return m;
	}, [products]);

	const productBySlug = useMemo(() => {
		const m: Record<string, Product> = {};
		for (const p of products) m[p.slug] = p;
		return m;
	}, [products]);

	const categoryBySlug = useMemo(() => {
		const m: Record<string, Category> = {};
		for (const c of categories) m[c.slug] = c;
		return m;
	}, [categories]);

	const addLine = ({ productId, qty = 1, customText = null, customImageUrl = null }: AddLineInput) =>
		setCart((lines) => {
			// No permitir superar el stock disponible (sumando todas las líneas del producto)
			const stock = productById[productId]?.stock ?? 0;
			const enCarrito = lines
				.filter((l) => l.productId === productId)
				.reduce((n, l) => n + l.qty, 0);
			const addQty = Math.min(qty, Math.max(0, stock - enCarrito));
			if (addQty <= 0) return lines;

			// Combina solo si es idéntica (mismo producto y misma personalización)
			const idx = lines.findIndex(
				(l) =>
					l.productId === productId &&
					(l.customText ?? null) === (customText ?? null) &&
					(l.customImageUrl ?? null) === (customImageUrl ?? null),
			);
			if (idx >= 0) {
				const next = [...lines];
				next[idx] = { ...next[idx], qty: next[idx].qty + addQty };
				return next;
			}
			return [...lines, { lineId: newLineId(), productId, qty: addQty, customText, customImageUrl }];
		});

	const incQty = (lineId: string) =>
		setCart((lines) => {
			const line = lines.find((l) => l.lineId === lineId);
			if (!line) return lines;
			const stock = productById[line.productId]?.stock ?? 0;
			const enCarrito = lines
				.filter((l) => l.productId === line.productId)
				.reduce((n, l) => n + l.qty, 0);
			if (enCarrito >= stock) return lines;
			return lines.map((l) => (l.lineId === lineId ? { ...l, qty: l.qty + 1 } : l));
		});

	const decQty = (lineId: string) =>
		setCart((lines) =>
			lines.flatMap((l) => {
				if (l.lineId !== lineId) return [l];
				return l.qty <= 1 ? [] : [{ ...l, qty: l.qty - 1 }];
			}),
		);

	const removeLine = (lineId: string) =>
		setCart((lines) => lines.filter((l) => l.lineId !== lineId));

	const clearCart = () => setCart([]);

	const cartLines: CartLine[] = useMemo(() => {
		return cart
			.map((l) => {
				const product = productById[l.productId];
				if (!product) return null;
				return {
					lineId: l.lineId,
					product,
					qty: l.qty,
					customText: l.customText,
					customImageUrl: l.customImageUrl,
					lineTotal: Number(product.price) * l.qty,
				};
			})
			.filter((x): x is CartLine => x !== null);
	}, [cart, productById]);

	const cartCount = cartLines.reduce((n, l) => n + l.qty, 0);
	const subtotal = cartLines.reduce((s, l) => s + l.lineTotal, 0);
	const productQty = (productId: string) =>
		cart.filter((l) => l.productId === productId).reduce((n, l) => n + l.qty, 0);

	const isFavorite = (productId: string) => favorites.has(productId);

	const toggleFavorite = (productId: string) => {
		if (!isLoggedIn) {
			router.push("/ingresar?next=" + encodeURIComponent(window.location.pathname));
			return;
		}
		// Optimista: refleja el cambio de inmediato y revierte si el servidor falla.
		const wasFav = favorites.has(productId);
		setFavorites((prev) => {
			const next = new Set(prev);
			if (wasFav) next.delete(productId);
			else next.add(productId);
			return next;
		});
		toggleFavoriteAction(productId).then((res) => {
			if (!res.ok) {
				setFavorites((prev) => {
					const next = new Set(prev);
					if (wasFav) next.add(productId);
					else next.delete(productId);
					return next;
				});
			}
		});
	};

	const value: StoreContextValue = {
		products,
		categories,
		categoryBySlug,
		productBySlug,
		cart,
		cartLines,
		cartCount,
		subtotal,
		addLine,
		incQty,
		decQty,
		removeLine,
		clearCart,
		productQty,
		isLoggedIn,
		favoriteCount: favorites.size,
		isFavorite,
		toggleFavorite,
		checkoutDefaults,
		cartOpen,
		openCart: () => setCartOpen(true),
		closeCart: () => setCartOpen(false),
		checkoutOpen,
		openCheckout: () => {
			setCartOpen(false);
			setCheckoutOpen(true);
		},
		closeCheckout: () => setCheckoutOpen(false),
	};

	return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
	const ctx = useContext(StoreContext);
	if (!ctx) throw new Error("useStore debe usarse dentro de <StoreProvider>");
	return ctx;
}
