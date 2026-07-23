import type { Metadata } from "next";
import { ProductDetail } from "@/components/product-detail";
import { getProductBySlug } from "@/lib/queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug } = await params;
	const product = await getProductBySlug(slug);
	if (!product) return { title: "Producto no encontrado" };

	const description = `${product.description} S/ ${Number(product.price).toFixed(2)} — Envío a todo el Perú.`;
	return {
		title: product.name,
		description,
		openGraph: {
			title: product.name,
			description,
			...(product.image_url
				? { images: [{ url: product.image_url, alt: product.name }] }
				: {}),
		},
		twitter: { card: product.image_url ? "summary_large_image" : "summary" },
	};
}

export default async function ProductPage({ params }: Props) {
	const { slug } = await params;
	const product = await getProductBySlug(slug);

	// Datos estructurados de producto (Google Shopping / resultados enriquecidos)
	const jsonLd = product
		? {
				"@context": "https://schema.org",
				"@type": "Product",
				name: product.name,
				description: product.description,
				...(product.image_url ? { image: product.image_url } : {}),
				offers: {
					"@type": "Offer",
					priceCurrency: "PEN",
					price: Number(product.price).toFixed(2),
					availability:
						product.stock > 0
							? "https://schema.org/InStock"
							: "https://schema.org/OutOfStock",
				},
		  }
		: null;

	return (
		<main>
			{jsonLd && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
				/>
			)}
			<ProductDetail slug={slug} />
		</main>
	);
}
