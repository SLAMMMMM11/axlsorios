# Roadmap — Axlsorios hacia tienda retail profesional

Plan por fases para llevar el demo actual a una tienda profesional. Ordenado por impacto.
Escala de esfuerzo: **S** (chico, ~1 sesión) · **M** (medio, 1–2 sesiones) · **L** (grande, 2–3 sesiones).

---

## ✅ Ya está hecho (base)
- Tienda: catálogo, detalle de producto, carrito (persistente), checkout con opciones peruanas.
- Landing de campaña: countdown en vivo, productos en promo, captura de leads.
- Panel admin: login seguro (solo staff), dashboard, pedidos (cambio de estado), productos (activar/desactivar), inventario (stock), cambiar contraseña, **responsive**.
- Desplegado en Cloudflare + Supabase. Imágenes profesionales (Unsplash) en catálogo, hero y "Nosotros".

---

## 🔴 FASE 1 — Autonomía del dueño + no perder ventas
*Objetivo: que el dueño maneje su tienda solo y se entere de cada venta.*

### 1.1 Gestión de productos desde el admin (CRUD) — ✅ HECHO (2026-07-09)
- Crear / editar / eliminar productos desde el panel: nombre, categoría, precio, descripción, tag, stock, activo, destacado.
- **Subida de imágenes** desde el admin → Supabase Storage (carpeta `custom/` del bucket `product-images`).
- Server Actions `saveProduct` / `deleteProduct` con verificación de staff. Delete bloqueado si el producto tiene pedidos (sugiere desactivar).
- Verificado end-to-end: crear (con slug auto), editar, eliminar, y aparece en la tienda pública.

### 1.2 Aviso de pedidos — ✅ HECHO (2026-07-09)
- **Coordinación por WhatsApp** (sin configurar nada): al confirmar, el cliente ve un botón que abre WhatsApp al negocio con el pedido pre-cargado (nro, items, totales, entrega, pago). Le sirve de confirmación al cliente y le llega el pedido al dueño. Número via `NEXT_PUBLIC_WHATSAPP` (hoy placeholder `51999999999` — cambiar al real).
- **Email automático al dueño** (opcional, listo): `lib/notify.ts` envía email por pedido vía Resend. GRACEFUL: si `RESEND_API_KEY`/`ORDER_NOTIFY_EMAIL` están vacíos, se omite sin romper nada. Para activarlo: cuenta gratis en Resend + subir la key como secreto.
- Verificado: pedido creado, botón de WhatsApp con mensaje correcto, email omitido sin errores.

---

## 🟠 FASE 2 — El corazón del negocio: personalización
*Objetivo: que el cliente pueda personalizar el producto en la web (hoy no se puede).*

### 2.1 Personalización de productos — ✅ HECHO (2026-07-09)
- En el detalle de productos personalizables: **dedicatoria/texto** + **subir foto** (con vista previa).
- Migración `0003`: `products.customizable`, `order_items.custom_text`, `order_items.custom_image_url`.
- Carrito refactorizado a **líneas independientes** (mismo producto con distintas personalizaciones). localStorage `axlsorios_cart_v2`.
- Foto del cliente → bucket `customer-uploads` (público) vía Server Action `uploadCustomImage`.
- La personalización viaja: producto → carrito → checkout → `order_items`, y va en el mensaje de WhatsApp.
- Panel admin: nro de pedido clickeable → modal con items + dedicatoria + foto descargable. Form de producto con check "Personalizable".
- Verificado end-to-end (texto + storage de foto + panel).
- Nota 2026-07-09: se probó una vista previa simple (foto+texto superpuestos sobre la imagen del producto) y **se eliminó a pedido del usuario** — por ahora basta con subir foto + dedicatoria. No re-agregarla en esa forma.

### 2.2 Mockup de la personalización — ✅ HECHO v1 (2026-07-09)
- `components/mug-mockup.tsx`: canvas que dibuja una taza (cuerpo + asa + sombreado cilíndrico) y **envuelve la foto del cliente** sobre la superficie con compresión cilíndrica + capa de sombra (multiply), más la dedicatoria. Gratis, fiel a la foto, sin IA.
- Se muestra en vivo en el detalle SOLO para productos de categoría "tazas" personalizables (`esTaza`), reemplazando la imagen del producto cuando hay foto o texto. Para cuadros/lapiceros: pendiente su propio mockup.
- v1 estilizado (no foto-realista). Verificado que renderiza taza+foto+texto. Mejora futura: mockup foto real por producto / guardar el mockup con el pedido.

### 2.2b (histórico) Enfoque descartado — **L**
- Objetivo: que el cliente vea la taza/cuadro con su foto ya "impresa" (curvada, con sombras).
- **Enfoque elegido: plantilla + canvas (GRATIS, opción B)** — NO IA generativa (puede alterar caras; en regalos con fotos de personas la fidelidad es crítica; "entrenar" una IA para esto no es práctico).
- Cómo: 1 foto-plantilla por producto con zona imprimible definida → el navegador dibuja la foto del cliente en esa zona con curvatura simulada (canvas) + capa de sombras. Fiel 100%, instantáneo, sin costo por render.
- Trabajo: preparar plantillas (taza/cuadro/lapicero) + componente canvas (~1-2 sesiones). Alternativa de pago si se quiere más pulido: Dynamic Mockups / Placid / API de Printful.
- Idealmente guardar el mockup generado junto al pedido para que el dueño lo vea.

---

## 🟢 FASE 3 — Conversión y descubrimiento
*Objetivo: que la gente encuentre la tienda, confíe y compre.*

### 3.1 Botón flotante de WhatsApp — ✅ HECHO (2026-07-09)
- Botón fijo (abajo-derecha) en tienda y landing, `wa.me/51906482963` con mensaje pre-cargado. Componente `whatsapp-button.tsx`.

### 3.2 SEO + vista previa al compartir (Open Graph) — ✅ HECHO (2026-07-09)
- Metadatos globales con template `%s | Axlsorios` + OG (`metadataBase` desde `NEXT_PUBLIC_SITE_URL` — **cambiar cuando haya dominio propio**).
- Por producto: `generateMetadata` (título, descripción con precio, **foto real como og:image**) + JSON-LD Product (precio PEN, stock).
- `robots.txt` (bloquea /admin y /login) + `sitemap.xml` dinámico con todos los productos activos.

### 3.3 Analítica + Píxel de Meta — **S/M**
- Google Analytics 4 + Píxel de Meta. Eventos: ver producto, agregar al carrito, compra, lead. Esencial para optimizar los anuncios de la landing.
- *Requiere del cliente:* cuentas de Google Analytics y Meta Business.

---

## 🔵 FASE 4 — Confianza y cumplimiento
### 4.1 Páginas legales — ✅ HECHO (2026-07-09)
- `/privacidad` (Ley 29733, menciona fotos de personalización), `/terminos` (pagos, personalización, precios) y `/envios` (tabla de costos/tiempos + devoluciones: personalizados sin devolución salvo defecto). Enlazadas desde el footer y en el sitemap.
- ⚠️ Son **plantillas razonables** con los datos conocidos del negocio — **la clienta debe validarlas** (especialmente tiempos de entrega/producción y política de cambios).

### 4.2 Stock real en la tienda — ✅ HECHO (2026-07-09)
- Catálogo: badge "Agotado" + botón deshabilitado. Detalle: chip "Agotado por el momento" / "🔥 ¡Últimas N unidades!" (N<10), stepper topado al stock.
- Carrito: no permite superar el stock (sumando todas las líneas del producto). El checkout ya validaba en servidor.

---

## ⚪ FASE 5 — Nice to have (siguiente etapa)
- ✅ **Cupones de descuento (HECHO 2026-07-09)**: migración `0004` (`campaigns.discount_percent`, `orders.discount`/`discount_code`). Campo en checkout que valida contra la campaña activa (código + no vencida); el servidor re-valida y recalcula. Descuento en resumen, pedido, WhatsApp y email. El % de la landing ahora viene de la BD.
- ✅ **Buscador de productos (HECHO 2026-07-09)**: en el catálogo, por nombre/descripción, sin distinguir tildes ni mayúsculas.
- ✅ **Buscador** (hecho). ✅ **Cupones** (hecho).
- ✅ **Exportar pedidos y leads a CSV** (HECHO 2026-07-09): botón en `/admin/pedidos` y nueva página `/admin/leads` (antes los leads no se veían en el panel). `lib/csv.ts`.
- ✅ **Alerta de stock bajo en el dashboard** (HECHO 2026-07-09).
- ✅ **Mockups de cuadros y lapiceros** (HECHO 2026-07-09): `product-mockup.tsx` con variantes mug/frame/pen; el detalle elige por categoría.
- ✅ **Página 404 branded** (`app/not-found.tsx`).
- ✅ **Banner de campaña en la tienda (HECHO 2026-07-12)**: `campaign-banner.tsx`, barra superior que aparece solo si hay campaña activa (BD) y enlaza a `/campana`. Conecta la tienda con la landing (antes estaban desconectadas).
- ✅ **Fotos reales en la landing de campaña (HECHO 2026-07-12)**: las tarjetas de promo ahora usan `ProductImage` (foto real) en vez del placeholder.
- ✅ **Footer: contacto real (HECHO 2026-07-13)**: WhatsApp clickable (`wa.me/51906482963`), correo del negocio `Kellsarav.16@gmail.com` (mailto, temporal hasta tener dominio propio), Instagram (`axlsorios.ks`) y TikTok (`@axlsorios.ks`) enlazados. **Facebook pendiente** (la clienta no dio el enlace).
- ✅ **Cuentas de cliente v1 (HECHO 2026-07-12)**: auth OPCIONAL (el checkout invitado sigue). Migración `0005` (`profiles`, `addresses`, `favorites`, `orders.user_id` + RLS "solo lo suyo" + trigger de perfil). Ingreso en `/ingresar` (email+contraseña y Google), callback `/auth/callback`, recuperar contraseña. Área `/mi-cuenta`: perfil, **historial de pedidos con estado**, **direcciones guardadas** (CRUD), **favoritos** (corazón en catálogo/detalle) y **"volver a pedir"** (repite un pedido con su personalización). El pedido se liga a la cuenta si hay sesión. **Checkout pre-llenado (HECHO 2026-07-13):** para un cliente con sesión, el checkout se auto-rellena con perfil + dirección predeterminada (incluye el tipo de entrega) vía `getCheckoutDefaults` → `StoreProvider` → `checkout-modal`, con nota visible y sin pisar lo que el usuario edite. **Pendiente de activar por el cliente:** (1) `0005` ya ejecutada ✓; (2) activar Google en Auth → Providers; (3) definir política de confirmación por correo; (4) Supabase → Auth → URL Configuration (Site URL + Redirect URLs `/auth/callback`) para prod.
- Varias fotos por producto (galería). — pendiente
- Reseñas de clientes. — pendiente (mejor con ventas reales)
- Variantes de producto (tamaño / tipo). — pendiente (solo si el negocio lo necesita)

---

## ⏸️ Diferido (a coordinar con el cliente)
- **Dominio propio** (`.pe`): compra + configuración + conexión a Cloudflare.
- **Pagos Yape/Plin**: manual (QR + confirmación) o automático (pasarela Izipay/Culqi/Niubiz).

---

## Orden sugerido
**1.1 → 1.2 → 2.1 → 3.1 → 3.2 → 3.3 → 4.1 → 4.2**, luego Fase 5.

Razón: primero que el dueño sea **autónomo** y no pierda ventas (Fase 1), luego la función **diferenciadora** (Fase 2), después **tráfico y conversión** (Fase 3), y al final **confianza/legal** (Fase 4).

## Decisiones/cuentas que necesitamos del cliente
- Correo del negocio: ✅ **Kellsarav.16@gmail.com** (recibido 2026-07-09). ⚠️ Para activar los avisos por email con Resend SIN dominio propio, la cuenta de Resend debe crearse con ese mismo correo (el plan gratis solo entrega al correo dueño de la cuenta). Mejor: activar junto con la compra del dominio (verificando el dominio se puede enviar a cualquier correo desde pedidos@dominio).
- Número de WhatsApp: ✅ +51 906 482 963 (ya configurado en el sitio).
- ¿Quiere WhatsApp automático al cliente? (tiene costo).
- Cuentas de Google Analytics y Meta Business (o las creamos).
- Sus políticas de envío/devoluciones (para las páginas legales).
- Qué productos son personalizables y cómo.
