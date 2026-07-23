"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/mi-cuenta/actions";

const LINKS = [
	{ href: "/mi-cuenta", label: "Perfil", exact: true },
	{ href: "/mi-cuenta/pedidos", label: "Mis pedidos" },
	{ href: "/mi-cuenta/direcciones", label: "Direcciones" },
	{ href: "/mi-cuenta/favoritos", label: "Favoritos" },
	{ href: "/mi-cuenta/clave", label: "Contraseña" },
];

export function AccountNav() {
	const pathname = usePathname();

	return (
		<nav className="flex w-full flex-row flex-wrap gap-1.5 md:w-56 md:flex-col">
			{LINKS.map((l) => {
				const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
				return (
					<Link
						key={l.href}
						href={l.href}
						className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
							active
								? "bg-coral text-white"
								: "bg-surface text-ink hover:bg-cream"
						}`}
					>
						{l.label}
					</Link>
				);
			})}
			<form action={signOut} className="mt-2 md:mt-4">
				<button
					type="submit"
					className="w-full rounded-xl border border-border px-4 py-2.5 text-left text-sm font-bold text-muted transition-colors hover:border-coral hover:text-coral"
				>
					Cerrar sesión
				</button>
			</form>
		</nav>
	);
}
