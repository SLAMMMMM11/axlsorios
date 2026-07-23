import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/account";
import { AccountNav } from "@/components/account/account-nav";

// Área de cuenta del cliente. El middleware ya bloquea sin sesión; aquí
// re-verificamos en el servidor por seguridad y para armar la navegación.
export default async function CuentaLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const user = await getCurrentUser();
	if (!user) redirect("/ingresar?next=/mi-cuenta");

	return (
		<main className="mx-auto max-w-[1100px] px-5 py-10">
			<h1 className="mb-1 font-display text-3xl font-bold text-ink">Mi cuenta</h1>
			<p className="mb-8 text-sm text-muted">{user.email}</p>

			<div className="flex flex-col gap-8 md:flex-row">
				<AccountNav />
				<div className="min-w-0 flex-1">{children}</div>
			</div>
		</main>
	);
}
