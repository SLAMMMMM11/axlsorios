# Handoff: Axlsorios — E-commerce de souvenirs personalizados (Perú)

## Overview
Axlsorios vende tazas, cuadros y lapiceros personalizados en Perú. Este paquete cubre tres piezas: la tienda pública (catálogo + carrito + checkout), un panel administrativo (pedidos/productos/inventario) y una landing de marketing para campañas con descuento.

## About the Design Files
The `.dc.html` files in this bundle are **design references** built as interactive HTML prototypes (Claude "Design Components" — plain React under the hood, inline styles, no build step). They are not production code to copy verbatim. The task is to **recreate these designs in the target codebase's actual stack** (e.g. React/Next.js, Vue, or whatever framework/backend the project uses) — matching the visual system and interaction behavior described below, using that codebase's existing component patterns, state management, and data layer. If no frontend framework exists yet, choose the most appropriate one for an e-commerce storefront + admin dashboard.

Each `.dc.html` file currently uses **hardcoded mock data** (arrays of products/orders defined at the top of the `<script>` block) and **local component state** for cart/filters/forms — there is no real backend, persistence, or payment integration. All of that needs to be built.

## Fidelity
**High-fidelity.** Colors, typography, spacing, copy (in Spanish, targeting Peru), and all interaction/motion details below are final-intent and should be recreated precisely.

## Files in this bundle
- `Axlsorios-Tienda.dc.html` — public storefront
- `Axlsorios-Admin.dc.html` — internal admin panel
- `Axlsorios-Landing.dc.html` — marketing/campaign landing page
- `logo.png` — brand logo (circular, pink wordmark "axlsorios" on cream)
- `screenshots/` — reference screenshots of each screen (hero, product detail, cart drawer, admin dashboard/pedidos, landing hero/testimonials ribbon)

## Design Tokens

**Colors**
- Background (cream/ivory): `#FBF6F1`
- White surface: `#FFFFFF`
- Primary text (near-black/charcoal): `#241F23` (headings), `#2E2A2E` (body dark), `#6B6570` (muted body/secondary text)
- Primary accent (coral/rose — CTAs, prices, active states): `#D9636B`, hover/darker shade `#B94A57`
- Secondary accent (brass/gold — kickers, luxury highlights, stat numbers): `#C9A96A` (fill/dividers), `#A8823F` (text on gold outline badges)
- Light tint of primary (badges, hover backgrounds): `#F7DEE1`
- Category tint colors: tazas `#F7DEE1`, cuadros `#F3E7D6`, lapiceros `#E4E9DD`, corporativo `#E3E6F3`
- Borders: `#ECE3DA`
- Dark sections (footer, admin sidebar, countdown blocks): `#2E2A2E` / `#241F23`, muted text on dark `#C9C1BB`, dark surface variant `#3A3540`
- Status colors (admin): pendiente bg `#FCEFD8` / text `#9A6A1A`; enviado bg `#E3E9F7` / text `#3B5AA6`; entregado bg `#E4EFE0` / text `#3E7A3C`; error/agotado bg `#F7DEE1` / text `#B94A57`

**Typography**
- Headings/display: `Playfair Display` (weights 600/700/800), serif — used for all `h1`/`h2`/`h3` and the "axlsorios" wordmark
- Body/UI: `Nunito Sans` (weights 400/600/700/800) — nav, paragraphs, buttons, form labels
- Secondary UI font seen in a few places: `Poppins` (700/800) — used for prices and some card titles (legacy from an earlier pass; fine to standardize on Nunito Sans + Playfair Display only)
- Placeholder/mono captions ("foto: producto"): `JetBrains Mono` 400, 10–13px, color `#B94A57` at ~0.8 opacity

**Spacing/Radius**
- Section max-width: 1280px (storefront/admin), 1100px (landing)
- Card radius: 14–20px; pill/badge radius: 999px
- Section padding: 48–96px vertical on desktop

**Shadows**
- Card hover: `0 20–24px 40–44px rgba(46,42,46,0.08–0.1)`
- Button shadow (primary CTA): `0 8–10px 20–24px rgba(217,99,107,0.25–0.3)`
- Drawer/modal shadow: `-12px 0 40px rgba(0,0,0,0.14)` (cart drawer), standard modal elevation

## Assets
- `logo.png`: circular brand mark, cream background, coral "Axlsorios" wordmark + "SOUVENIRS · ARTE · ESTILO" tagline in slate blue-gray. Provided by the client (not AI-generated).
- **All product/hero/"nosotros" imagery is placeholder** — colored tint boxes with a large emoji icon (☕ tazas, 🖼️ cuadros, ✒️ lapiceros, 🏢 corporativo, 🤝 nosotros) and a small monospace caption like "foto: producto". These must be replaced with real product photography before launch. The client does not yet have product photos ready (sketch/pitch stage) — flag this to whoever picks up the project.

---

## Screen 1: Tienda (storefront) — `Axlsorios-Tienda.dc.html`

### Purpose
Browse/filter products, view product detail pages, manage a cart, and check out with Peru-specific delivery and payment options.

### Layout & Components

**Header** — sticky, `rgba(255,255,255,0.82)` with `backdrop-filter: blur(14px)`, bottom border `#ECE3DA`. Left: 46px circular logo + "axlsorios" wordmark (Playfair Display, coral). Center: nav links (Inicio, Catálogo, Nosotros, Contacto) anchor-scrolling to sections, color `#4A5060` → coral on hover. Right: pill "🛍 Carrito" button with a coral circular count badge that only renders when `cartCount > 0`.

**Hero** (`#top`) — two-column flex (text left, image right, wraps under ~700px). Kicker: outlined pill (1px `#C9A96A` border, no fill, gold text, uppercase, `white-space: nowrap`). H1: Playfair Display 700, 52px. A 56×3px gold divider bar under the H1. Paragraph, then two CTAs: solid coral button ("Ver catálogo") and outlined button ("Pedido corporativo"). All hero elements fade/slide in on page load (`opacity 0 → 1`, `translateY(28px) → 0`, staggered ~80–150ms apart). Image side is a solid-tint placeholder box with 3 stacked emoji + caption.

**Category strip** — 4-column responsive grid (`auto-fit, minmax(220px,1fr)`) of clickable cards: small tinted icon square (emoji), label, product count. Clicking sets the active catalog filter. Hover: lift `translateY(-6px)` + shadow.

**Catálogo** (`#catalogo`) — heading + a native `<select>` for sort (Destacados / Precio asc / Precio desc). Row of filter chips (Todas + 4 categories) — active chip is solid coral, inactive is white/bordered. Product grid (`auto-fill, minmax(250px,1fr)`): each card has a clickable image+title area (navigates to product detail) and price + "Agregar"/"En carrito (n)" button (adds without navigating — needs its own click handler, not bubbled from the card). Card tag badge (dark pill, top-left of image) shows "Personalizable" / "Set x2" / "Nuevo" / "Eco" / "Mayoreo". Empty-state message when a filtered category has no products.

**Product detail page** — replaces the hero/catalog/nosotros block in place (same header/footer persist) when a product is selected; a "← Volver al catálogo" text button returns to the catalog view and scrolls to top. Two-column layout: large image placeholder left, right side has tag badge, H1 title, **fixed unit price** (does not change with quantity), long description, a quantity stepper (−/+, min 1) next to a full-width "Agregar al carrito" button, then a separate "Subtotal (n unid.): S/ X" line below (kept visually distinct from the unit price — this was a fixed bug, don't regress it), then a small trust line ("✓ Personalizable · ✓ Envío a todo el Perú"). Below: "También te puede interesar" — up to 3 related products from the same category, same card treatment, also clickable to navigate.

**Nosotros** (`#nosotros`) — white section, image placeholder + copy, 3 stat blocks (Playfair Display gold numbers: +2,500 pedidos, 24 regiones, 4.9★) — only shown as part of the catalog view, not the product detail view.

**Footer** (`#contacto`) — dark (`#2E2A2E`), 4-column grid: brand + tagline, contact info (WhatsApp/email/address), payment/shipping badges (Yape, Plin, Visa, Mastercard, Olva Courier, Shalom), social icon circles (IG/FB/TT placeholders).

**Cart drawer** — right-side slide-in panel (420px, `transform: translateX()`, `0.4s cubic-bezier(0.22,1,0.36,1)`), backdrop is a blurred dark scrim (`rgba(36,31,35,0.5)`, `backdrop-filter: blur(3px)`) whose opacity is driven by a **computed numeric value** (`cartOpen ? 1 : 0`), not the raw boolean (a real bug we hit and fixed — don't bind opacity directly to a boolean state value). Line items show a tinted thumbnail, name, unit price, qty stepper, remove link, and line total. Footer of drawer: subtotal + "Proceder al pago" (disabled/muted when cart is empty).

**Checkout modal** — center overlay, `animation: modalIn` (scale+fade, `0.35s cubic-bezier(0.22,1,0.36,1)`). Form fields: nombre, teléfono (both required, inline red-bordered + error text on failed validation), tipo de entrega (radio: Delivery Lima S/10, Envío a provincia/Olva-Shalom S/15, Recojo en tienda gratis), conditional address/agency field (hidden entirely for "Recojo"), método de pago (radio: Yape/Plin, Tarjeta, Contraentrega — **Contraentrega is disabled/greyed unless delivery type is Lima**, and auto-resets to Yape if the user switches away from Lima while it was selected), an order summary box (subtotal/envío/total), and a submit button that validates all required fields client-side before showing a confirmation screen with a generated order number and a payment-method-specific instruction line.

### Interactions & Behavior
- All hover states use `transition` (0.25–0.35s ease or cubic-bezier) — lift + shadow on cards, color/transform on buttons/links.
- Product cards and detail-page related items are clickable to navigate; only the explicit "Agregar" button adds to cart without navigating (needs `stopPropagation`-equivalent handling in the target framework if the whole card is also clickable).
- Cart state, selected product, filters, sort, and checkout form are all client-side state in this prototype — the real app needs this backed by actual product/order data and (ideally) persisted cart state (e.g. localStorage or server session) across reloads.
- Order number in this prototype is a random `AXL-####` — replace with real order creation.

### State Management (as prototyped, for reference)
- `category`, `sort` — catalog filters
- `cart: { [productId]: qty }`
- `cartOpen`, `checkoutOpen`, `orderPlaced`, `orderNumber`
- `selectedProductId`, `detailQty` — product detail page
- `form: { name, phone, deliveryType, address, payment }`, `errors` — checkout form

---

## Screen 2: Admin — `Axlsorios-Admin.dc.html`

### Purpose
Internal dashboard for managing orders, products, and inventory.

### Layout & Components
- **Sidebar** (240px, dark `#2E2A2E`): logo + "axlsorios admin" wordmark, nav (Dashboard/Pedidos/Productos/Inventario — active item has coral background), session footer chip.
- **Dashboard**: 4 KPI cards (ventas hoy, pedidos del mes, ticket promedio, pedidos pendientes — each with a delta line colored green for positive / coral-red for attention-needed), a weekly sales bar chart (7 bars, tallest day highlighted coral, others in a muted gold tint), and a "top productos" list with horizontal progress bars.
- **Pedidos**: status filter chips (Todos/Pendiente/Enviado/Entregado) + a table (pedido id, cliente, método de pago, total, fecha, and a `<select>` to change status inline — colored per status per the token list above).
- **Productos**: table with name/categoría/precio/stock (stock < 10 shown in gold/amber, 0 shown in coral-red) and a toggle switch for active/inactive.
- **Inventario**: table with stock count, +/− stepper, and a status badge (OK / Stock bajo / Agotado) computed from stock level.

### Interactions & Behavior
- All data is local mock state (`ORDERS`, `PRODUCTS` arrays) — status changes, stock adjustments, and active toggles only mutate in-memory state, nothing persists. Needs a real backend (orders API, inventory API) and almost certainly auth/roles.
- Typography follows the same tokens as the storefront (Playfair Display headings, Nunito Sans body) for brand consistency, but this is an internal tool — feel free to prioritize data density over motion here.

---

## Screen 3: Landing — `Axlsorios-Landing.dc.html`

### Purpose
Standalone campaign/promo page (e.g. for paid ads) driving a lead ("reserve your discount") or direct catalog visit.

### Layout & Components
- Dark announcement bar (free shipping message) above a simple header (logo + single CTA anchor-linking to the lead form).
- Hero: outlined gold kicker (campaign name), Playfair Display H1, paragraph, a **live countdown timer** (days/horas/min/seg, updates every second via `setInterval`, target = "now + 2 days" in this prototype — replace with the real campaign end date/time), and a primary CTA with a discount code called out below it.
- Promo product row: 3 cards showing category-tinted placeholder + emoji, name, and price shown as promo price (struck-through original price on the right).
- **Social proof / testimonials — auto-scrolling ribbon**: an infinite horizontal marquee (`@keyframes marquee { translateX(0) → translateX(-50%) }`, `28s linear infinite`), built by rendering the testimonials list **twice back-to-back** so the loop is seamless, with a `mask-image` fade on both edges of the container and `animation-play-state: paused` on hover. This replaced an earlier static 3-column grid per client request — keep the auto-rotating ribbon behavior when rebuilding.
- Lead form: nombre + WhatsApp fields with the same inline validation pattern as checkout, success state shows a confirmation message echoing back the phone number entered.

### Interactions & Behavior
- Countdown must be recomputed from a real, server- or CMS-configurable campaign end date in production (not hardcoded "+2 days").
- Lead form in this prototype doesn't send data anywhere — needs to POST to a real CRM/lead endpoint (email, WhatsApp Business API, spreadsheet, etc. — confirm with the client which they use).

---

## Notes for whoever implements this
- This is presentation/pitch-stage work — the client explicitly does not have real product photography yet. All imagery placeholders should be swapped for real photos before any real launch, but the palette/emoji-icon treatment is intentional design language for the sketch and can be kept if photos aren't ready at implementation time either.
- Peru-specific commerce details baked into the design: Yape/Plin, Olva Courier/Shalom shipping agencies, Lima-only contraentrega (cash on delivery), soles (`S/`) currency formatting.
- Keep the coral (`#D9636B`) + gold (`#C9A96A`) two-accent system consistent across all three surfaces; don't introduce additional accent hues.
