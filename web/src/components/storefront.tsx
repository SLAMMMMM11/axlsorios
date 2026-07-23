"use client";

import { useMemo, useState } from "react";
import { useStore } from "./store-provider";
import { ProductCard } from "./product-card";
import { TazasShowcase } from "./tazas-showcase";
import { CorporateShowcase } from "./corporate-showcase";

type Sort = "destacados" | "asc" | "desc";

// Normaliza para buscar sin distinguir mayúsculas ni tildes
const norm = (s: string) =>
	s
		.normalize("NFD")
		.replace(/[̀-ͯ]/g, "")
		.toLowerCase();

export function Storefront() {
	const { products, categories } = useStore();
	const [category, setCategory] = useState<string>("todas");
	const [sort, setSort] = useState<Sort>("destacados");
	const [search, setSearch] = useState("");

	const countByCategory = useMemo(() => {
		const m: Record<string, number> = {};
		for (const p of products) m[p.category_id] = (m[p.category_id] || 0) + 1;
		return m;
	}, [products]);

	const visible = useMemo(() => {
		let list =
			category === "todas"
				? products
				: products.filter((p) => {
						const cat = categories.find((c) => c.id === p.category_id);
						return cat?.slug === category;
				  });
		const q = norm(search.trim());
		if (q) {
			list = list.filter(
				(p) => norm(p.name).includes(q) || norm(p.description).includes(q),
			);
		}
		if (sort === "asc") list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
		if (sort === "desc") list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
		return list;
	}, [products, categories, category, sort, search]);

	const selectCategory = (slug: string) => {
		setCategory(slug);
		document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<>
			{/* Tira de categorías */}
			<section className="mx-auto max-w-[1280px] px-5 py-8">
				<div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))]">
					{categories.map((c) => (
						<button
							key={c.id}
							onClick={() => selectCategory(c.slug)}
							className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 text-left transition-all hover:-translate-y-1.5 hover:shadow-[0_22px_42px_rgba(46,42,46,0.09)]"
						>
							<span
								className="flex h-12 w-12 items-center justify-center rounded-xl text-2xl"
								style={{ background: c.tint_color }}
							>
								{c.emoji}
							</span>
							<span>
								<span className="block font-bold text-ink">{c.name}</span>
								<span className="text-sm text-muted">
									{countByCategory[c.id] || 0} productos
								</span>
							</span>
						</button>
					))}
				</div>
			</section>

			{/* Sección Destacada de Tazas con Fotos Reales Extraídas */}
			<TazasShowcase />

			{/* Catálogo */}
			<section id="catalogo" className="mx-auto max-w-[1280px] px-5 py-8">
				<div className="mb-6 flex flex-wrap items-center justify-between gap-4">
					<h2 className="font-display text-4xl font-bold text-ink">Catálogo</h2>
					<div className="flex flex-wrap items-center gap-3">
						<div className="relative">
							<span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
								🔍
							</span>
							<input
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								placeholder="Buscar producto…"
								className="w-52 rounded-full border border-border bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-coral"
							/>
						</div>
						<select
							value={sort}
							onChange={(e) => setSort(e.target.value as Sort)}
							className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink"
						>
							<option value="destacados">Destacados</option>
							<option value="asc">Precio: menor a mayor</option>
							<option value="desc">Precio: mayor a menor</option>
						</select>
					</div>
				</div>

				<div className="mb-7 flex flex-wrap gap-2">
					{[{ slug: "todas", name: "Todas" }, ...categories].map((c) => {
						const active = category === c.slug;
						return (
							<button
								key={c.slug}
								onClick={() => setCategory(c.slug)}
								className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
									active
										? "bg-coral text-white"
										: "border border-border bg-white text-ink hover:border-coral hover:text-coral"
								}`}
							>
								{c.name}
							</button>
						);
					})}
				</div>

				{visible.length === 0 ? (
					<p className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center text-muted">
						{search.trim()
							? `No encontramos productos para "${search.trim()}".`
							: "No hay productos en esta categoría todavía."}
					</p>
				) : (
					<div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))]">
						{visible.map((p) => (
							<ProductCard key={p.id} product={p} />
						))}
					</div>
				)}
			</section>

			{/* Sección de Clientes Corporativos & Trabajos Reales */}
			<CorporateShowcase />
		</>
	);
}
