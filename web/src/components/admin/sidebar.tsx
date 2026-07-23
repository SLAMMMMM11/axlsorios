"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "@/app/admin/actions";

const NAV = [
	{ label: "Dashboard", href: "/admin", icon: "📊" },
	{ label: "Pedidos", href: "/admin/pedidos", icon: "📦" },
	{ label: "Productos", href: "/admin/productos", icon: "🏷️" },
	{ label: "Inventario", href: "/admin/inventario", icon: "📋" },
	{ label: "Leads", href: "/admin/leads", icon: "📨" },
	{ label: "Mi cuenta", href: "/admin/cuenta", icon: "👤" },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
	const pathname = usePathname();
	return (
		<nav className="flex-1 space-y-1 px-3 py-3">
			{NAV.map((n) => {
				const active = pathname === n.href;
				return (
					<Link
						key={n.href}
						href={n.href}
						onClick={onNavigate}
						className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors ${
							active ? "bg-coral text-white" : "text-[#C9C1BB] hover:bg-white/5 hover:text-white"
						}`}
					>
						<span>{n.icon}</span>
						{n.label}
					</Link>
				);
			})}
		</nav>
	);
}

function SessionFooter({ email }: { email?: string }) {
	return (
		<div className="border-t border-white/10 p-4">
			<div className="mb-2 truncate text-xs text-[#C9C1BB]/70">{email}</div>
			<form action={signOut}>
				<button className="w-full rounded-lg border border-white/15 py-2 text-xs font-bold text-white transition-colors hover:bg-white/5">
					Cerrar sesión
				</button>
			</form>
		</div>
	);
}

function Wordmark() {
	return (
		<div className="flex items-center gap-2.5">
			<Image src="/logo.png" alt="Axlsorios" width={36} height={36} className="rounded-full" />
			<span className="font-display text-lg font-bold text-white">
				axlsorios <span className="text-coral">admin</span>
			</span>
		</div>
	);
}

export function AdminSidebar({ email }: { email?: string }) {
	const [open, setOpen] = useState(false);

	return (
		<>
			{/* Escritorio: barra lateral fija */}
			<aside className="hidden w-60 shrink-0 flex-col bg-dark text-[#C9C1BB] md:flex">
				<div className="px-5 py-5">
					<Wordmark />
				</div>
				<NavLinks />
				<SessionFooter email={email} />
			</aside>

			{/* Móvil: barra superior con hamburguesa */}
			<header className="sticky top-0 z-30 flex items-center justify-between bg-dark px-4 py-3 text-white md:hidden">
				<Wordmark />
				<button
					onClick={() => setOpen(true)}
					aria-label="Abrir menú"
					className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-xl"
				>
					☰
				</button>
			</header>

			{/* Móvil: drawer deslizante */}
			<div
				onClick={() => setOpen(false)}
				className="fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden"
				style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
			/>
			<aside
				className="fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-dark text-[#C9C1BB] shadow-xl transition-transform duration-300 md:hidden"
				style={{ transform: open ? "translateX(0)" : "translateX(-100%)" }}
			>
				<div className="flex items-center justify-between px-5 py-5">
					<Wordmark />
					<button
						onClick={() => setOpen(false)}
						aria-label="Cerrar menú"
						className="text-2xl text-[#C9C1BB]"
					>
						×
					</button>
				</div>
				<NavLinks onNavigate={() => setOpen(false)} />
				<SessionFooter email={email} />
			</aside>
		</>
	);
}
