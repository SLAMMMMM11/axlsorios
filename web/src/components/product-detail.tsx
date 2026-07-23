"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "./store-provider";
import { ProductImage } from "./product-image";
import { ProductCard } from "./product-card";
import { FavoriteButton } from "./favorite-button";
import { ProductMockup, type MockupVariant, type CustomFont, type CustomColor } from "./product-mockup";
import { uploadCustomImage } from "@/app/actions";
import { formatPEN } from "@/lib/types";

const SUGGESTED_TEXTS = [
	"Con mucho amor ❤️",
	"Feliz Aniversario ✨",
	"Para el mejor papá 🏆",
	"Fuerza & Éxito 🚀",
];

const FONTS: { id: CustomFont; label: string; styleClass: string } = [
	{ id: "playfair", label: "Serif Elegante", styleClass: "font-serif" },
	{ id: "dancing", label: "Manuscrita", styleClass: "italic" },
	{ id: "cinzel", label: "Clásica Capital", styleClass: "uppercase tracking-widest text-xs" },
	{ id: "sans", label: "Minimalista", styleClass: "font-sans" },
] as const;

const COLORS: { id: CustomColor; label: string; bgHex: string; borderHex: string } = [
	{ id: "dark", label: "Tinta Negra", bgHex: "bg-[#241F23]", borderHex: "border-[#241F23]" },
	{ id: "gold", label: "Dorado Grabado", bgHex: "bg-[#C9A96A]", borderHex: "border-[#C9A96A]" },
	{ id: "coral", label: "Coral Accent", bgHex: "bg-[#D9636B]", borderHex: "border-[#D9636B]" },
] as const;

export function ProductDetail({ slug }: { slug: string }) {
	const router = useRouter();
	const { productBySlug, products, categories, addLine, openCart } = useStore();
	const [qty, setQty] = useState(1);
	const [customText, setCustomText] = useState("");
	const [customFont, setCustomFont] = useState<CustomFont>("playfair");
	const [customColor, setCustomColor] = useState<CustomColor>("dark");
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
	const showMockup = product.customizable && mockVariant;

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
		// Construir texto de personalización completo incluyendo la fuente elegida si existe
		const fullCustomText = customText.trim()
			? `${customText.trim()}`
			: null;

		addLine({
			productId: product.id,
			qty,
			customText: fullCustomText,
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
				className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-muted hover:text-coral transition-colors"
			>
				← Volver al catálogo
			</button>

			<div className="flex flex-wrap gap-10 lg:gap-14">
				{/* Visualización de Producto / Simulador Canvas */}
				<div className="min-w-[300px] flex-1">
					{showMockup && mockVariant ? (
						<div className="sticky top-24">
							<div className="relative aspect-square overflow-hidden rounded-3xl bg-[#FBF6F1] border-2 border-gold/30 shadow-lg">
								<ProductMockup
									variant={mockVariant}
									photoUrl={preview}
									text={customText}
									font={customFont}
									color={customColor}
								/>
								<div className="absolute top-4 left-4 rounded-full bg-surface/90 px-3 py-1 text-[11px] font-extrabold text-gold-text shadow-sm backdrop-blur-md">
									✨ Live Preview Canvas
								</div>
							</div>
							<p className="mt-3 text-center text-xs font-semibold text-muted">
								✨ Vista previa simulada en tiempo real — ajustaremos tipografía y márgenes antes de la impresión final.
							</p>
						</div>
					) : (
						<div className="aspect-square overflow-hidden rounded-3xl border border-border shadow-sm">
							<ProductImage product={product} category={category} emojiSize="text-8xl" />
						</div>
					)}
				</div>

				{/* Panel de Personalización y Detalles */}
				<div className="min-w-[300px] flex-1">
					{product.tag && (
						<span className="inline-block rounded-full bg-dark/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
							{product.tag}
						</span>
					)}
					<div className="mt-3 flex items-start justify-between gap-3">
						<h1 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">{product.name}</h1>
						<FavoriteButton
							productId={product.id}
							size={22}
							className="mt-1 h-11 w-11 shrink-0 border border-border text-ink hover:border-coral"
						/>
					</div>
					<div className="mt-3 text-3xl font-extrabold text-coral">{formatPEN(unitPrice)}</div>
					<p className="mt-4 text-base sm:text-[17px] leading-relaxed text-muted">{product.description}</p>

					{agotado && (
						<div className="mt-4 inline-block rounded-full bg-[#F7DEE1] px-4 py-1.5 text-sm font-bold text-[#B94A57]">
							Agotado por el momento
						</div>
					)}
					{stockBajo && (
						<div className="mt-4 inline-block rounded-full bg-[#FCEFD8] px-4 py-1.5 text-sm font-bold text-[#9A6A1A]">
							🔥 ¡Últimas {product.stock} unidades disponibles!
						</div>
					)}

					{/* Panel del Personalizador Interactivo */}
					{product.customizable && (
						<div className="mt-6 rounded-3xl border border-gold/50 bg-[#FAF4ED] p-5 shadow-sm">
							<div className="mb-4 flex items-center justify-between">
								<div className="flex items-center gap-2 text-sm font-extrabold text-gold-text">
									<span className="text-base">🎨</span> Personaliza en Tiempo Real
								</div>
								<span className="text-[11px] font-bold text-muted bg-white px-2.5 py-1 rounded-full border border-gold/30">
									Sin costo adicional
								</span>
							</div>

							{/* 1. Texto / Dedicatoria */}
							<div className="mb-4">
								<div className="flex justify-between items-center mb-1.5">
									<label className="text-sm font-bold text-ink">Dedicatoria o Nombre</label>
									<span className="text-xs text-muted">{customText.length}/120</span>
								</div>
								<input
									value={customText}
									onChange={(e) => setCustomText(e.target.value)}
									maxLength={120}
									placeholder="Ej. Feliz cumpleaños, Mamá ❤️"
									className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-all focus:border-coral focus:ring-2 focus:ring-coral/20 shadow-sm"
								/>
								{/* Chips de Inspiración */}
								<div className="mt-2.5 flex flex-wrap items-center gap-1.5">
									<span className="text-[11px] font-bold text-muted mr-1">Ideas rápidas:</span>
									{SUGGESTED_TEXTS.map((t) => (
										<button
											key={t}
											type="button"
											onClick={() => setCustomText(t)}
											className="rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-semibold text-ink hover:border-coral hover:text-coral transition-colors"
										>
											{t}
										</button>
									))}
								</div>
							</div>

							{/* 2. Estilo de Fuente */}
							<div className="mb-4">
								<label className="mb-1.5 block text-sm font-bold text-ink">Estilo de Tipografía</label>
								<div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
									{FONTS.map((f) => (
										<button
											key={f.id}
											type="button"
											onClick={() => setCustomFont(f.id)}
											className={`rounded-xl border p-2.5 text-center text-xs font-bold transition-all ${
												customFont === f.id
													? "border-coral bg-coral/10 text-coral shadow-sm ring-1 ring-coral"
													: "border-border bg-white text-ink hover:border-coral/50"
											}`}
										>
											<span className={`block mb-0.5 text-sm ${f.styleClass}`}>Abc</span>
											<span className="text-[10px] text-muted leading-none">{f.label}</span>
										</button>
									))}
								</div>
							</div>

							{/* 3. Color del Grabado / Tinta */}
							<div className="mb-4">
								<label className="mb-1.5 block text-sm font-bold text-ink">Color de Grabado / Tinta</label>
								<div className="flex items-center gap-3">
									{COLORS.map((c) => (
										<button
											key={c.id}
											type="button"
											onClick={() => setCustomColor(c.id)}
											className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
												customColor === c.id
													? "border-coral bg-white text-coral ring-2 ring-coral/30 shadow-sm"
													: "border-border bg-white text-ink hover:border-coral/40"
											}`}
										>
											<span className={`h-3.5 w-3.5 rounded-full ${c.bgHex} shadow-inner`} />
											<span>{c.label}</span>
										</button>
									))}
								</div>
							</div>

							{/* 4. Subida de Foto (opcional si la categoría lo permite) */}
							{mockVariant !== "pen" && (
								<div>
									<label className="mb-1.5 block text-sm font-bold text-ink">Tu foto para la taza/cuadro (opcional)</label>
									<div className="flex items-center gap-3 rounded-2xl border border-border bg-white p-3 shadow-sm">
										<div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-border bg-[#FAF4ED] flex items-center justify-center">
											{preview ? (
												// eslint-disable-next-line @next/next/no-img-element
												<img src={preview} alt="" className="h-full w-full object-cover" />
											) : (
												<span className="text-xl">📷</span>
											)}
										</div>
										<div className="flex-1">
											<input
												type="file"
												accept="image/*"
												onChange={onFile}
												className="w-full text-xs text-muted file:mr-3 file:rounded-full file:border-0 file:bg-coral file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-coral-dark"
											/>
											{uploading && <p className="mt-1 text-xs text-muted">Subiendo imagen…</p>}
											{customImageUrl && !uploading && (
												<p className="mt-1 text-xs font-bold text-[#3E7A3C]">✓ Imagen lista para el grabado</p>
											)}
											{uploadError && <p className="mt-1 text-xs text-coral">{uploadError}</p>}
										</div>
									</div>
								</div>
							)}
						</div>
					)}

					{/* Botones de Compra y Cantidad */}
					<div className="mt-6 flex items-center gap-3">
						<div className="flex items-center gap-3 rounded-full border border-border bg-white px-3 py-2 shadow-sm">
							<button
								onClick={() => setQty((q) => Math.max(1, q - 1))}
								className="text-lg font-bold text-ink px-1 hover:text-coral"
							>
								−
							</button>
							<span className="w-6 text-center font-bold text-ink">{qty}</span>
							<button
								onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
								className="text-lg font-bold text-ink px-1 hover:text-coral"
							>
								+
							</button>
						</div>
						<button
							onClick={add}
							disabled={uploading || agotado}
							className="flex-1 rounded-full bg-coral px-7 py-3.5 text-base font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:-translate-y-0.5 hover:bg-coral-dark disabled:cursor-not-allowed disabled:bg-muted/40 disabled:shadow-none"
						>
							{agotado ? "Agotado" : uploading ? "Subiendo foto…" : "🛒 Agregar al carrito"}
						</button>
					</div>

					{/* Subtotal y Badges de Garantía Local */}
					<div className="mt-4 flex items-center justify-between text-sm font-semibold text-muted">
						<span>Subtotal ({qty} unid.):</span>
						<span className="text-base font-extrabold text-ink">{formatPEN(unitPrice * qty)}</span>
					</div>

					<div className="mt-6 rounded-2xl border border-border bg-surface p-4 text-xs space-y-2.5 text-muted shadow-sm">
						<div className="flex items-center gap-2">
							<span className="text-base">🚚</span>
							<span>Envíos a todo el Perú vía <strong>Olva Courier & Shalom</strong> (Lima y Provincias)</span>
						</div>
						<div className="flex items-center gap-2">
							<span className="text-base">💳</span>
							<span>Pago 100% seguro con <strong>Yape, Plin o Transferencia</strong></span>
						</div>
						<div className="flex items-center gap-2">
							<span className="text-base">💬</span>
							<span>Te contactamos por WhatsApp si necesitamos ajustar el diseño antes de imprimir</span>
						</div>
					</div>
				</div>
			</div>

			{related.length > 0 && (
				<div className="mt-16 border-t border-border/80 pt-10">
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
