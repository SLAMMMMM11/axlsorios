"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "./store-provider";
import { ProductImage } from "./product-image";
import { ProductCard } from "./product-card";
import { FavoriteButton } from "./favorite-button";
import { ProductMockup, type MockupVariant } from "./product-mockup";
import { uploadCustomImage } from "@/app/actions";
import { formatPEN } from "@/lib/types";

export function ProductDetail({ slug }: { slug: string }) {
	const router = useRouter();
	const { productBySlug, products, categories, addLine, openCart } = useStore();
	const [qty, setQty] = useState(1);
	const [customText, setCustomText] = useState("");
	const [customImageUrl, setCustomImageUrl] = useState<string | null>(null);
	const [preview, setPreview] = useState<string | null>(null);
	const [uploading, setUploading] = useState(false);
	const [uploadError, setUploadError] = useState<string | null>(null);

	const product = productBySlug[slug];

	if (!product) {
		return (
			<div className="mx-auto max-w-[1280px] px-5 py-20 text-center">
				<p className="text-muted">Producto no encontrado.</p>
				<Link href="/#catalogo" className="mt-4 inline-block font-bold text-coral">
					← Volver al catálogo
				</Link>
			</div>
		);
	}

	const category = categories.find((c) => c.id === product.category_id);
	const related = products
		.filter((p) => p.category_id === product.category_id && p.id !== product.id)
		.slice(0, 3);
	const unitPrice = Number(product.price);
	const agotado = product.stock === 0;
	const stockBajo = !agotado && product.stock < 10;
	const mockVariant: MockupVariant | null =
		category?.slug === "tazas"
			? "mug"
			: category?.slug === "cuadros"
			? "frame"
			: category?.slug === "lapiceros"
			? "pen"
			: null;
	const showMockup = product.customizable && mockVariant && (preview || customText.trim());

	const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setUploadError(null);
		setCustomImageUrl(null);
		if (file.size > 5 * 1024 * 1024) {
			setPreview(null);
			setUploadError("La imagen supera 5MB. Usa una más liviana.");
			return;
		}
		setPreview(URL.createObjectURL(file));
		setUploading(true);
		try {
			const fd = new FormData();
			fd.append("file", file);
			const res = await uploadCustomImage(fd);
			if (res.ok) setCustomImageUrl(res.url);
			else {
				setUploadError(res.error);
				setPreview(null);
			}
		} catch {
			setUploadError("No se pudo subir la imagen. Revisa tu conexión e intenta de nuevo.");
			setPreview(null);
		} finally {
			setUploading(false);
		}
	};

	const add = () => {
		addLine({
			productId: product.id,
			qty,
			customText: customText.trim() || null,
			customImageUrl,
		});
		// limpiar la personalización para poder agregar otra distinta
		setQty(1);
		setCustomText("");
		setCustomImageUrl(null);
		setPreview(null);
		openCart();
	};

	return (
		<div className="mx-auto max-w-[1280px] px-5 py-8">
			<button
				onClick={() => router.push("/#catalogo")}
				className="mb-6 text-sm font-bold text-muted hover:text-coral"
			>
				← Volver al catálogo
			</button>

			<div className="flex flex-wrap gap-10">
				<div className="min-w-[280px] flex-1">
					{showMockup && mockVariant ? (
						<div>
							<div className="aspect-square overflow-hidden rounded-3xl bg-[#FBF6F1]">
								<ProductMockup variant={mockVariant} photoUrl={preview} text={customText} />
							</div>
							<p className="mt-2 text-center text-xs text-muted">
								✨ Vista previa referencial — el diseño final se ajusta antes de imprimir.
							</p>
						</div>
					) : (
						<div className="aspect-square overflow-hidden rounded-3xl">
							<ProductImage product={product} category={category} emojiSize="text-8xl" />
						</div>
					)}
				</div>

				<div className="min-w-[280px] flex-1">
					{product.tag && (
						<span className="inline-block rounded-full bg-dark/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
							{product.tag}
						</span>
					)}
					<div className="mt-3 flex items-start justify-between gap-3">
						<h1 className="font-display text-4xl font-bold text-ink">{product.name}</h1>
						<FavoriteButton
							productId={product.id}
							size={22}
							className="mt-1 h-11 w-11 shrink-0 border border-border text-ink hover:border-coral"
						/>
					</div>
					<div className="mt-3 text-3xl font-extrabold text-coral">{formatPEN(unitPrice)}</div>
					<p className="mt-4 text-[17px] leading-relaxed text-muted">{product.description}</p>

					{agotado && (
						<div className="mt-4 inline-block rounded-full bg-[#F7DEE1] px-4 py-1.5 text-sm font-bold text-[#B94A57]">
							Agotado por el momento
						</div>
					)}
					{stockBajo && (
						<div className="mt-4 inline-block rounded-full bg-[#FCEFD8] px-4 py-1.5 text-sm font-bold text-[#9A6A1A]">
							🔥 ¡Últimas {product.stock} unidades!
						</div>
					)}

					{/* Personalización */}
					{product.customizable && (
						<div className="mt-6 rounded-2xl border border-gold/40 bg-[#FBF6F1] p-4">
							<div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-gold-text">
								✨ Personaliza tu producto
							</div>

							<label className="mb-1 block text-sm font-bold text-ink">Dedicatoria / texto</label>
							<input
								value={customText}
								onChange={(e) => setCustomText(e.target.value)}
								maxLength={120}
								placeholder="Ej. Feliz cumpleaños, mamá ❤️"
								className="mb-3 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-sm outline-none focus:border-coral"
							/>

							<label className="mb-1 block text-sm font-bold text-ink">Tu foto (opcional)</label>
							<div className="flex items-center gap-3">
								<div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-white">
									{preview ? (
										// eslint-disable-next-line @next/next/no-img-element
										<img src={preview} alt="" className="h-full w-full object-cover" />
									) : (
										<div className="flex h-full w-full items-center justify-center text-xl text-muted">📷</div>
									)}
								</div>
								<div>
									<input
										type="file"
										accept="image/*"
										onChange={onFile}
										className="text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-coral file:px-3 file:py-2 file:text-xs file:font-bold file:text-white"
									/>
									{uploading && <p className="mt-1 text-xs text-muted">Subiendo…</p>}
									{customImageUrl && !uploading && (
										<p className="mt-1 text-xs text-[#3E7A3C]">✓ Foto lista</p>
									)}
									{uploadError && <p className="mt-1 text-xs text-coral">{uploadError}</p>}
								</div>
							</div>
						</div>
					)}

					<div className="mt-6 flex items-center gap-3">
						<div className="flex items-center gap-3 rounded-full border border-border bg-white px-3 py-2">
							<button
								onClick={() => setQty((q) => Math.max(1, q - 1))}
								className="text-lg text-ink"
							>
								−
							</button>
							<span className="w-6 text-center font-bold">{qty}</span>
							<button
								onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
								className="text-lg text-ink"
							>
								+
							</button>
						</div>
						<button
							onClick={add}
							disabled={uploading || agotado}
							className="flex-1 rounded-full bg-coral px-6 py-3 font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark disabled:cursor-not-allowed disabled:bg-muted/40 disabled:shadow-none"
						>
							{agotado ? "Agotado" : uploading ? "Subiendo foto…" : "Agregar al carrito"}
						</button>
					</div>

					<div className="mt-4 text-sm font-semibold text-muted">
						Subtotal ({qty} unid.): {formatPEN(unitPrice * qty)}
					</div>
					<div className="mt-3 text-sm text-gold-text">
						{product.customizable ? "✓ Personalizable · " : ""}✓ Envío a todo el Perú
					</div>
				</div>
			</div>

			{related.length > 0 && (
				<div className="mt-16">
					<h2 className="mb-6 font-display text-3xl font-bold text-ink">
						También te puede interesar
					</h2>
					<div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))]">
						{related.map((p) => (
							<ProductCard key={p.id} product={p} />
						))}
					</div>
				</div>
			)}
		</div>
	);
}
