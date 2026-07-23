import { createClient } from "./supabase/server";
import type { Address, Order, OrderItem, Product, Profile } from "./types";

// Lecturas del área de cuenta del cliente. Usan el cliente con sesión (RLS):
// cada usuario solo obtiene SUS propios datos.

export async function getCurrentUser() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	return user;
}

export async function getProfile(): Promise<Profile | null> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return null;
	const { data } = await supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle();
	return data;
}

export async function getFavoriteIds(): Promise<string[]> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return [];
	// Tolerante: si la migración 0005 aún no se aplicó (tabla inexistente), no
	// rompas la tienda para usuarios con sesión — simplemente sin favoritos.
	try {
		const { data, error } = await supabase
			.from("favorites")
			.select("product_id")
			.eq("user_id", user.id);
		if (error) return [];
		return (data ?? []).map((f) => f.product_id);
	} catch {
		return [];
	}
}

export async function getFavoriteProducts(): Promise<Product[]> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return [];
	const { data } = await supabase
		.from("favorites")
		.select("product:products(*)")
		.eq("user_id", user.id)
		.order("created_at", { ascending: false });
	// El join devuelve { product: Product } por fila.
	return ((data ?? []) as unknown as { product: Product | null }[])
		.map((f) => f.product)
		.filter((p): p is Product => !!p && p.active);
}

export async function getAddresses(): Promise<Address[]> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return [];
	const { data } = await supabase
		.from("addresses")
		.select("*")
		.eq("user_id", user.id)
		.order("is_default", { ascending: false })
		.order("created_at", { ascending: false });
	return data ?? [];
}

export type CheckoutDefaults = {
	name: string;
	phone: string;
	deliveryType: Address["delivery_type"];
	address: string;
};

// Datos para pre-llenar el checkout de un cliente con sesión: usa su dirección
// predeterminada (o la más reciente) y cae al perfil. Devuelve null si no hay
// nada útil o si el usuario es invitado. Tolerante a fallos (no rompe la tienda).
export async function getCheckoutDefaults(): Promise<CheckoutDefaults | null> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return null;
	try {
		const [{ data: profile }, { data: addrs }] = await Promise.all([
			supabase.from("profiles").select("full_name, phone").eq("user_id", user.id).maybeSingle(),
			supabase
				.from("addresses")
				.select("*")
				.eq("user_id", user.id)
				.order("is_default", { ascending: false })
				.order("created_at", { ascending: false })
				.limit(1),
		]);
		const addr = (addrs ?? [])[0] as Address | undefined;

		const name = addr?.recipient_name || profile?.full_name || "";
		const phone = addr?.phone || profile?.phone || "";
		const deliveryType = addr?.delivery_type ?? "lima";
		const address = deliveryType === "recojo" ? "" : addr?.address ?? "";

		if (!name && !phone && !address) return null;
		return { name, phone, deliveryType, address };
	} catch {
		return null;
	}
}

export type OrderWithItems = Order & { items: OrderItem[] };

export async function getMyOrders(): Promise<OrderWithItems[]> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return [];
	const { data } = await supabase
		.from("orders")
		.select("*, items:order_items(*)")
		.eq("user_id", user.id)
		.order("created_at", { ascending: false });
	return (data ?? []) as OrderWithItems[];
}
