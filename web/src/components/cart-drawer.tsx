"use client";

import { useStore } from "./store-provider";
import { ProductImage } from "./product-image";
import { formatPEN } from "@/lib/types";

export function CartDrawer() {
	const {
		cartOpen,
		closeCart,
		cartLines,
		subtotal,
		incQty,
		decQty,
		removeLine,
		openCheckout,
		categories,
	} = useStore();

	return (
		<>
			{/* Backdrop — opacidad como valor numérico, no booleano */}
			<div
				onClick={closeCart}
				className="fixed inset-0 z-50 bg-[rgba(36,31,35,0.5)] backdrop-blur-[3px] transition-opacity duration-300"
				style={{
					opacity: cartOpen ? 1 : 0,
					pointerEvents: cartOpen ? "auto" : "none",
				}}
			/>

			{/* Panel */}
			<aside
				className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[420px] flex-col bg-cream shadow-[-12px_0_40px_rgba(0,0,0,0.14)] transition-transform duration-[400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
				style={{ transform: cartOpen ? "translateX(0)" : "translateX(100%)" }}
			>
				<div className="flex items-center justify-between border-b border-border px-5 py-4">
					<h3 className="font-display text-xl font-bold text-ink">Tu carrito</h3>
					<button onClick={closeCart} className="text-2xl text-muted hover:text-ink">
						×
					</button>
				</div>

				<div className="flex-1 overflow-y-auto px-5 py-4">
					{cartLines.length === 0 ? (
						<p className="mt-10 text-center text-muted">Tu carrito está vacío.</p>
					) : (
						<ul className="space-y-4">
							{cartLines.map(({ lineId, product, qty, lineTotal, customText, customImageUrl }) => {
								const category = categories.find((c) => c.id === product.category_id);
								return (
									<li key={lineId} className="flex gap-3">
										<div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl">
											{customImageUrl ? (
												// eslint-disable-next-line @next/next/no-img-element
												<img src={customImageUrl} alt="" className="h-full w-full object-cover" />
											) : (
												<ProductImage product={product} category={category} emojiSize="text-2xl" />
											)}
										</div>
										<div className="flex-1">
											<div className="flex justify-between gap-2">
												<span className="text-sm font-bold text-ink">{product.name}</span>
												<button
													onClick={() => removeLine(lineId)}
													className="text-xs text-muted hover:text-coral"
												>
													Quitar
												</button>
											</div>
											{(customText || customImageUrl) && (
												<div className="mt-0.5 text-xs text-gold-text">
													✨ {customText ? `"${customText}"` : ""}
													{customText && customImageUrl ? " · " : ""}
													{customImageUrl ? "con foto" : ""}
												</div>
											)}
											<div className="text-xs text-muted">{formatPEN(Number(product.price))}</div>
											<div className="mt-1.5 flex items-center justify-between">
												<div className="flex items-center gap-2">
													<button
														onClick={() => decQty(lineId)}
														className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink"
													>
														−
													</button>
													<span className="w-5 text-center text-sm font-bold">{qty}</span>
													<button
														onClick={() => incQty(lineId)}
														className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-ink"
													>
														+
													</button>
												</div>
												<span className="text-sm font-extrabold text-coral">
													{formatPEN(lineTotal)}
												</span>
											</div>
										</div>
									</li>
								);
							})}
						</ul>
					)}
				</div>

				<div className="border-t border-border px-5 py-4">
					<div className="mb-3 flex justify-between text-base font-extrabold text-ink">
						<span>Subtotal</span>
						<span>{formatPEN(subtotal)}</span>
					</div>
					<button
						disabled={cartLines.length === 0}
						onClick={openCheckout}
						className="w-full rounded-xl bg-coral py-3.5 font-extrabold text-white shadow-[0_9px_22px_rgba(217,99,107,0.28)] transition-all hover:bg-coral-dark disabled:cursor-not-allowed disabled:bg-muted/40 disabled:shadow-none"
					>
						Proceder al pago
					</button>
				</div>
			</aside>
		</>
	);
}
