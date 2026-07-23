import Link from "next/link";
import { getMyOrders, getProfile } from "@/lib/account";
import { ProfileForm } from "@/components/account/profile-form";

export const metadata = { title: "Mi cuenta" };

export default async function PerfilPage() {
	const [profile, orders] = await Promise.all([getProfile(), getMyOrders()]);

	return (
		<div className="space-y-8">
			<section className="rounded-2xl border border-border bg-surface p-6">
				<h2 className="mb-4 font-display text-xl font-bold text-ink">Mis datos</h2>
				<ProfileForm
					fullName={profile?.full_name ?? ""}
					phone={profile?.phone ?? ""}
				/>
			</section>

			<section className="grid gap-4 sm:grid-cols-2">
				<Link
					href="/mi-cuenta/pedidos"
					className="rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-coral"
				>
					<div className="text-3xl font-extrabold text-coral">{orders.length}</div>
					<div className="mt-1 text-sm font-bold text-ink">Pedidos realizados</div>
					<div className="mt-0.5 text-xs text-muted">Ver historial y estado →</div>
				</Link>
				<Link
					href="/mi-cuenta/favoritos"
					className="rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-coral"
				>
					<div className="text-3xl">♥</div>
					<div className="mt-1 text-sm font-bold text-ink">Favoritos</div>
					<div className="mt-0.5 text-xs text-muted">Tu lista de deseos →</div>
				</Link>
			</section>
		</div>
	);
}
