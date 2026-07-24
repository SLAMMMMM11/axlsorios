import type { Metadata } from "next";
import Link from "next/link";
import { CorporateShowcase } from "@/components/corporate-showcase";

export const metadata: Metadata = {
	title: "Tazas Corporativas y Publicitarias al Por Mayor | Axlsorios",
	description:
		"Tazas corporativas con logo para empresas en Perú. Merchandising, bienvenida de colaboradores y eventos de marca.",
};

const PRODUCTS = [
	{
		id: "corp-white",
		name: "Taza Corporativa Blanca 11oz",
		price: "Desde S/ 12.00 / unid.",
		tag: "💼 POR MAYOR",
		desc: "Cerámica brillante de alta blancura. Estampado cerámico vitrificado indeleble ideal para logos corporativos.",
		image: "/tazas/Taza-Corporativa-home.webp",
		features: ["Descuentos progresivos por volumen", "Impresión a full color 360°", "Caja individual opcional"],
	},
	{
		id: "corp-set",
		name: "Packs de Bienvenida Colaboradores",
		price: "Cotización a medida",
		tag: "🎁 PACK EMPRESA",
		desc: "Set corporativo que incluye taza personalizada + caja con branding de tu marca.",
		image: "/tazas/Tazas-personalizadas-corporativas-3.webp",
		features: ["Diseño de mockup previo gratis", "Despacho masivo a todo el Perú", "Factura electrónica (IGV)"],
	},
	{
		id: "corp-boss",
		name: "Taza para Jefes & Ejecutivos",
		price: "S/ 30.00",
		tag: "👔 EJECUTIVO",
		desc: "Taza personalizada de lujo con dedicatoria profesional y acabados premium.",
		image: "/tazas/Disenos-de-tazas-para-jefes.webp",
		features: ["Acabado pulido de alta gama", "Diseño personalizado por profesión", "Entrega rápida"],
	},
];

export default function TazasCorporativasPage() {
	return (
		<div className="mx-auto max-w-[1280px] px-5 py-10">
			<div className="mb-6 flex items-center gap-2 text-xs text-muted">
				<Link href="/" className="hover:text-coral">Inicio</Link>
				<span>/</span>
				<Link href="/tazas" className="hover:text-coral">Tazas</Link>
				<span>/</span>
				<span className="font-bold text-ink">Tazas Corporativas</span>
			</div>

			<div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-r from-[#241F23] to-[#1E2538] p-8 sm:p-12 text-white shadow-xl">
				<div className="max-w-2xl">
					<span className="inline-block rounded-full bg-gold/20 px-4 py-1.5 text-xs font-bold text-gold">
						🏢 Merchandising & Packs de Empresa
					</span>
					<h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
						Tazas Corporativas & Publicitarias
					</h1>
					<p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
						Potencia la presencia de tu marca con tazas personalizadas de alta durabilidad para tus clientes, colaboradores y eventos institucionales.
					</p>
					<div className="mt-6 flex flex-wrap gap-3">
						<a
							href="https://wa.me/51906482963?text=Hola!%20Deseo%20cotizar%20tazas%20corporativas%20al%20por%20mayor"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-extrabold text-white shadow-md hover:bg-coral-dark transition-all"
						>
							💬 Cotizar Pedido Corporativo
						</a>
					</div>
				</div>
			</div>

			{/* Modelos Corporativos */}
			<div className="mt-12">
				<h2 className="font-display text-3xl font-extrabold text-ink mb-6">
					Soluciones Corporativas
				</h2>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{PRODUCTS.map((p) => (
						<div key={p.id} className="overflow-hidden rounded-3xl border border-border bg-white p-5 shadow-sm transition-all hover:shadow-xl">
							<div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FBF6F1]">
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img src={p.image} alt={p.name} className="h-full w-full object-cover" />
								<span className="absolute top-3 left-3 rounded-full bg-dark/85 px-3 py-1 text-[10px] font-bold text-white">
									{p.tag}
								</span>
							</div>

							<h3 className="mt-4 font-display text-xl font-extrabold text-ink">{p.name}</h3>
							<p className="mt-2 text-xs text-muted leading-relaxed">{p.desc}</p>

							<ul className="mt-3 space-y-1 text-xs text-muted">
								{p.features.map((f) => (
									<li key={f} className="flex items-center gap-1.5">
										<span className="text-coral">✓</span> {f}
									</li>
								))}
							</ul>

							<div className="mt-5 flex items-center justify-between pt-4 border-t border-border">
								<span className="text-xl font-extrabold text-coral">{p.price}</span>
								<a
									href={`https://wa.me/51906482963?text=${encodeURIComponent(
										`Hola Axlsorios! Quisiera cotizar el producto corporativo "${p.name}"`
									)}`}
									target="_blank"
									rel="noopener noreferrer"
									className="rounded-full bg-coral px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-coral-dark transition-all"
								>
									Cotizar por WhatsApp
								</a>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Muro de Empresas Clientes */}
			<div className="mt-8">
				<CorporateShowcase />
			</div>
		</div>
	);
}
