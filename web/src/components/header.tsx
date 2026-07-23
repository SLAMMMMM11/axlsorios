"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "./store-provider";

const NAV = [
	{ label: "Inicio", href: "/#top" },
	{ label: "Tazas ☕", href: "/tazas" },
	{ label: "Catálogo", href: "/#catalogo" },
	{ label: "Nosotros", href: "/#nosotros" },
	{ label: "Contacto", href: "/#contacto" },
];

export function Header() {
	const { cartCount, openCart, isLoggedIn, favoriteCount } = useStore();

	return (
		<header className="sticky top-0 z-40 border-b border-border bg-white/80 backdrop-blur-md">
			<div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3">
				<Link href="/#top" className="flex items-center gap-2.5">
					<Image
						src="/logo.png"
						alt="Axlsorios"
						width={44}
						height={44}
						className="rounded-full"
					/>
					<span className="font-display text-2xl font-bold text-coral">axlsorios</span>
				</Link>

				<nav className="hidden items-center gap-7 md:flex">
					{NAV.map((n) => (
						<a
							key={n.href}
							href={n.href}
							className="text-sm font-semibold text-[#4A5060] transition-colors hover:text-coral"
						>
							{n.label}
						</a>
					))}
				</nav>

				<div className="flex items-center gap-2">
					<Link
						href={isLoggedIn ? "/mi-cuenta" : "/ingresar"}
						className="relative hidden items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-coral hover:text-coral sm:flex"
					>
						{isLoggedIn ? "👤 Mi cuenta" : "Ingresar"}
						{isLoggedIn && favoriteCount > 0 && (
							<span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-coral/10 px-1 text-[11px] font-bold text-coral">
								♥ {favoriteCount}
							</span>
						)}
					</Link>

					<button
						onClick={openCart}
						className="relative flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-coral hover:text-coral"
					>
						🛍 Carrito
						{cartCount > 0 && (
							<span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-[11px] font-bold text-white">
								{cartCount}
							</span>
						)}
					</button>
				</div>
			</div>
		</header>
	);
}
