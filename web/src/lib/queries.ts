import { createClient } from "./supabase/server";
import type { Campaign, Category, Product } from "./types";

// Lecturas del catálogo (públicas, respetan RLS: solo productos activos).

export async function getCategories(): Promise<Category[]> {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from("categories")
		.select("*")
		.order("position");
	if (error) throw new Error(error.message);
	return data ?? [];
}

export async function getProducts(): Promise<Product[]> {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from("products")
		.select("*")
		.eq("active", true)
		.order("featured", { ascending: false })
		.order("created_at", { ascending: true });
	if (error) throw new Error(error.message);
	return data ?? [];
}

// Un producto activo por slug (para metadatos SEO de la página de detalle).
export async function getProductBySlug(slug: string): Promise<Product | null> {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from("products")
		.select("*")
		.eq("slug", slug)
		.eq("active", true)
		.maybeSingle();
	if (error) throw new Error(error.message);
	return data;
}

// Campaña activa (para la landing). Devuelve la más próxima a vencer.
export async function getActiveCampaign(): Promise<Campaign | null> {
	const supabase = await createClient();
	const { data, error } = await supabase
		.from("campaigns")
		.select("*")
		.eq("active", true)
		.order("ends_at", { ascending: true })
		.limit(1)
		.maybeSingle();
	if (error) throw new Error(error.message);
	return data;
}
