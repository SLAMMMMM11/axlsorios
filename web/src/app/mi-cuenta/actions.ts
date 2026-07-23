"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { DeliveryType } from "@/lib/types";

export type ActionResult = { ok: true } | { ok: false; error: string };

// Todas las acciones usan el cliente con sesión del usuario (RLS): solo puede
// tocar SUS propios datos aunque manipulen el request.

async function requireUser() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect("/ingresar?next=/mi-cuenta");
	return { supabase, user };
}

// ---------- Perfil ----------
export async function updateProfile(input: {
	fullName: string;
	phone: string;
}): Promise<ActionResult> {
	const { supabase, user } = await requireUser();
	const { error } = await supabase.from("profiles").upsert({
		user_id: user.id,
		full_name: input.fullName.trim(),
		phone: input.phone.trim(),
	});
	if (error) return { ok: false, error: "No se pudo guardar el perfil." };
	revalidatePath("/mi-cuenta");
	return { ok: true };
}

// ---------- Direcciones ----------
export async function saveAddress(input: {
	id?: string | null;
	label: string;
	recipientName: string;
	phone: string;
	deliveryType: DeliveryType;
	address: string;
	isDefault: boolean;
}): Promise<ActionResult> {
	const { supabase, user } = await requireUser();
	if (!input.recipientName.trim() || !input.address.trim())
		return { ok: false, error: "Faltan datos de la dirección." };

	// Si se marca como predeterminada, desmarcar las demás.
	if (input.isDefault) {
		await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
	}

	const row = {
		user_id: user.id,
		label: input.label.trim() || "Casa",
		recipient_name: input.recipientName.trim(),
		phone: input.phone.trim(),
		delivery_type: input.deliveryType,
		address: input.address.trim(),
		is_default: input.isDefault,
	};

	const { error } = input.id
		? await supabase.from("addresses").update(row).eq("id", input.id).eq("user_id", user.id)
		: await supabase.from("addresses").insert(row);

	if (error) return { ok: false, error: "No se pudo guardar la dirección." };
	revalidatePath("/mi-cuenta/direcciones");
	return { ok: true };
}

export async function deleteAddress(id: string): Promise<ActionResult> {
	const { supabase, user } = await requireUser();
	const { error } = await supabase.from("addresses").delete().eq("id", id).eq("user_id", user.id);
	if (error) return { ok: false, error: "No se pudo eliminar la dirección." };
	revalidatePath("/mi-cuenta/direcciones");
	return { ok: true };
}

// ---------- Favoritos ----------
export type ToggleFavoriteResult =
	| { ok: true; favorited: boolean }
	| { ok: false; needsAuth?: boolean; error: string };

export async function toggleFavorite(productId: string): Promise<ToggleFavoriteResult> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return { ok: false, needsAuth: true, error: "Inicia sesión para guardar favoritos." };

	const { data: existing } = await supabase
		.from("favorites")
		.select("product_id")
		.eq("user_id", user.id)
		.eq("product_id", productId)
		.maybeSingle();

	if (existing) {
		const { error } = await supabase
			.from("favorites")
			.delete()
			.eq("user_id", user.id)
			.eq("product_id", productId);
		if (error) return { ok: false, error: "No se pudo actualizar el favorito." };
		revalidatePath("/mi-cuenta/favoritos");
		return { ok: true, favorited: false };
	}

	const { error } = await supabase.from("favorites").insert({ user_id: user.id, product_id: productId });
	if (error) return { ok: false, error: "No se pudo actualizar el favorito." };
	revalidatePath("/mi-cuenta/favoritos");
	return { ok: true, favorited: true };
}

// ---------- Contraseña ----------
export async function updatePassword(newPassword: string): Promise<ActionResult> {
	const { supabase } = await requireUser();
	if (newPassword.length < 6) return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
	const { error } = await supabase.auth.updateUser({ password: newPassword });
	if (error) return { ok: false, error: "No se pudo actualizar la contraseña." };
	return { ok: true };
}

// ---------- Cerrar sesión ----------
export async function signOut() {
	const supabase = await createClient();
	await supabase.auth.signOut();
	redirect("/");
}
