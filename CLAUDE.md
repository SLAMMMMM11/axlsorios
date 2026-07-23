# Axlsorios

E-commerce peruano de souvenirs personalizados (tazas, cuadros, lapiceros). Tres superficies: tienda pública, panel admin y landing de campaña. Idioma del producto y del negocio: **español (Perú)**.

## Stack
- `web/`: Next.js 16 App Router + Tailwind 4, deploy a **Cloudflare Workers** vía `@opennextjs/cloudflare`
- **Supabase**: Postgres + RLS + Auth (solo el admin usa login). Migraciones en `supabase/migrations/`.

## Comandos (desde `web/`)
- `npm run dev` — desarrollo (localhost:3000)
- `npm run build` — build de verificación (**usa `next build --webpack`**, ver abajo)
- `npm run preview` — build + preview en workerd local
- `npm run deploy` — deploy a Cloudflare

## Deploy
- **En vivo:** https://axlsorios.axlsorios.workers.dev (Worker `axlsorios`, cuenta del usuario).
- ⚠️ **El build DEBE usar webpack, no Turbopack.** El script `build` es `next build --webpack`. Con Turbopack (el default de Next 16), OpenNext falla en runtime con `ChunkLoadError` y todas las rutas dan 500. No revertir a `next build` a secas.
- Vars públicas (`NEXT_PUBLIC_SUPABASE_*`) en `wrangler.jsonc`. Secreto `SUPABASE_SERVICE_ROLE_KEY` se sube con `wrangler secret put` (por Worker; no está en el repo).
- ⚠️ **NO renombrar `middleware.ts` a `proxy.ts`** (aunque Next 16 lo sugiera con un warning). La convención `proxy` usa runtime Node.js, que OpenNext/Cloudflare no soporta → rompe el build con "Node.js middleware is not currently supported". `middleware.ts` usa Edge runtime y sí funciona. El warning es inofensivo.

## Reglas del proyecto
- **Diseño**: `design/README.md` es el contrato de diseño (alta fidelidad, final). Tokens ya definidos en `web/src/app/globals.css` (Tailwind `@theme`). Solo dos acentos: coral `#D9636B` y dorado `#C9A96A` — no introducir otros colores de acento. Tipografías: Playfair Display (títulos) + Nunito Sans (UI), cargadas en `layout.tsx`.
- **Imágenes**: para el demo se cargaron fotos profesionales (Unsplash, licencia libre) en **Supabase Storage** bucket público `product-images`. Los 12 productos: `products.image_url` → `<slug>.jpg` (si null, cae al placeholder emoji). El hero y Nosotros: `hero.tsx` y `nosotros.tsx` referencian `site-hero.jpg` y `site-nosotros.jpg` del mismo bucket (URLs hardcodeadas → cambiarlas requiere redeploy). Cuando el cliente tenga sus fotos reales, se reemplazan en el bucket con el mismo nombre. **NO usar fotos de otras webs/competidores** (el usuario lo pidió una vez; se rechazó por copyright — solo Unsplash/Pexels u otras de licencia libre, o las del propio cliente).
- **Perú-específico**: moneda `S/` (helper `formatPEN` en `src/lib/types.ts`), pagos Yape/Plin/tarjeta/contraentrega, envíos Olva/Shalom. **Contraentrega solo con delivery Lima** (validado también con un CHECK en la BD).
- **Datos**: pedidos y leads se crean del lado servidor con el cliente admin (`src/lib/supabase/admin.ts`, service role). Nunca importarlo en componentes cliente. Lectura pública solo de productos activos/categorías/campañas activas (RLS).
- **Cuentas de cliente (auth OPCIONAL)**: coexisten con el login de staff. El cliente puede comprar como invitado (checkout por WhatsApp intacto) o crear cuenta. Migración `0005`: `profiles`, `addresses`, `favorites`, `orders.user_id` (nullable) + RLS "solo lo suyo" y trigger que crea el perfil al registrarse. Un cliente NO es staff (tabla `staff`) → no entra a `/admin` (el gate lo manda a `/mi-cuenta`, sin cerrar sesión). Área de cuenta en `/mi-cuenta/*` (perfil, pedidos+estado, direcciones, favoritos, contraseña), protegida por `middleware.ts`. Ingreso en `/ingresar` (email+contraseña y Google); callback en `/auth/callback`. **Google OAuth requiere activar el proveedor en el panel de Supabase** (Auth → Providers). Favoritos: fuente de verdad en `StoreProvider` (toggle optimista); si no hay sesión, redirige a `/ingresar`.
- **Countdown de la landing**: leer `campaigns.ends_at` de la BD, nunca hardcodear la fecha.
