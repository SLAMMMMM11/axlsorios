"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "./store-provider";

const MUG_SUBMENU = [
	{ label: "Ver Todas las Tazas", href: "/tazas", icon: "☕" },
	{ label: "Tazas Mágicas", href: "/tazas/magicas", icon: "🔥", badge: "Revelado Térmico" },
	{ label: "Tazas Enamel / Peltre", href: "/tazas/enamel", icon: "🏕️", badge: "Vintage / Acero" },
	{ label: "Tazas Corporativas", href: "/tazas/corporativas", icon: "💼", badge: "Por Mayor" },
	{ label: "Tazas de Vidrio", href: "/tazas/vidrio", icon: "🍵", badge: "Cristalino" },
	{ label: "Tazas Temáticas", href: "/tazas/tematicas", icon: "🎨", badge: "Memes / Eventos" },
];

export function Header() {
	const { cartCount, openCart, isLoggedIn, favoriteCount } = useStore();
	const [dropdownOpen, setDropdownOpen] = useState(false);

	return (
		<header className="sticky top-0 z-40 border-b border-border bg-white/80 backdrop-blur-md">
			<div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3">
				{/* Logo */}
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

				{/* Navegación Desktop */}
				<nav className="hidden items-center gap-7 md:flex">
					<Link href="/#top" className="text-sm font-semibold text-[#4A5060] transition-colors hover:text-coral">
						Inicio
					</Link>

					{/* Dropdown Tipos de Tazas */}
					<div
						className="relative"
						onMouseEnter={() => setDropdownOpen(true)}
						onMouseLeave={() => setDropdownOpen(false)}
					>
						<Link
							href="/tazas"
							className="inline-flex items-center gap-1.5 text-sm font-bold text-coral transition-colors hover:text-coral-dark py-1"
						>
							<span>Tipos de Tazas ☕</span>
							<span className="text-xs transition-transform duration-200">▾</span>
						</Link>

						{/* Submenú desplegable */}
						{dropdownOpen && (
							<div className="absolute top-full left-0 w-64 rounded-2xl border border-border bg-surface p-2 shadow-2xl animate-[modalIn_0.2s_ease-out]">
								<div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gold-text border-b border-border/60 mb-1">
									Modelos de Tazas
								</div>
								{MUG_SUBMENU.map((item) => (
									<Link
										key={item.href}
										href={item.href}
										className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold text-ink transition-colors hover:bg-coral/10 hover:text-coral"
									>
										<div className="flex items-center gap-2">
											<span className="text-sm">{item.icon}</span>
											<span>{item.label}</span>
										</div>
										{item.badge && (
											<span className="rounded-full bg-gold/15 px-2 py-0.5 text-[9px] font-bold text-gold-text">
												{item.badge}
											</span>
										)}
									</Link>
								))}
							</div>
						)}
					</div>

					<Link href="/#catalogo" className="text-sm font-semibold text-[#4A5060] transition-colors hover:text-coral">
						Catálogo
					</Link>
					<Link href="/#nosotros" className="text-sm font-semibold text-[#4A5060] transition-colors hover:text-coral">
						Nosotros
					</Link>
					<Link href="/#contacto" className="text-sm font-semibold text-[#4A5060] transition-colors hover:text-coral">
						Contacto
					</Link>
				</nav>

				{/* Acciones de Carrito & Cuenta */}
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

