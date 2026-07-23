import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/queries";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://demo.axlsorios.workers.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	let productEntries: MetadataRoute.Sitemap = [];
	try {
		const products = await getProducts();
		productEntries = products.map((p) => ({
			url: `${SITE_URL}/producto/${p.slug}`,
			changeFrequency: "weekly",
			priority: 0.8,
		}));
	} catch {
		// Si la BD no responde, publicamos al menos las páginas fijas.
	}

	return [
		{ url: SITE_URL, changeFrequency: "daily", priority: 1 },
		{ url: `${SITE_URL}/campana`, changeFrequency: "weekly", priority: 0.6 },
		{ url: `${SITE_URL}/envios`, changeFrequency: "monthly", priority: 0.3 },
		{ url: `${SITE_URL}/terminos`, changeFrequency: "monthly", priority: 0.2 },
		{ url: `${SITE_URL}/privacidad`, changeFrequency: "monthly", priority: 0.2 },
		...productEntries,
	];
}
