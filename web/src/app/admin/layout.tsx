import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/sidebar";

// Gate del panel admin: exige sesión + membresía en la tabla `staff`.
export default async function AdminLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/login");

	// Gracias a RLS (is_staff()), esta consulta solo devuelve fila si el usuario es staff.
	const { data: staff } = await supabase
		.from("staff")
		.select("user_id")
		.eq("user_id", user.id)
		.maybeSingle();
	// Usuario con sesión pero que no es staff (p. ej. un cliente): no cerramos su
	// sesión, solo lo mandamos a su área de cuenta.
	if (!staff) {
		redirect("/mi-cuenta");
	}

	return (
		<div className="flex min-h-screen flex-col bg-cream md:flex-row">
			<AdminSidebar email={user.email} />
			<div className="min-w-0 flex-1 overflow-x-auto">{children}</div>
		</div>
	);
}
