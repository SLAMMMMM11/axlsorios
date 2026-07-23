# Axlsorios — E-commerce de souvenirs personalizados 🇵🇪

Tazas, cuadros y lapiceros personalizados con envío a todo el Perú. Tres superficies:

1. **Tienda pública** — catálogo, carrito, checkout con opciones peruanas (Yape/Plin, Olva/Shalom, contraentrega solo Lima).
2. **Panel admin** — pedidos, productos, inventario (requiere login).
3. **Landing de campaña** — countdown, productos en promo, formulario de leads.

El diseño de referencia (alta fidelidad, final) está en [`design/`](design/README.md) — leerlo antes de construir UI.

## Stack

| Capa | Tecnología |
|---|---|
| Frontend / SSR | Next.js 16 (App Router) + Tailwind CSS 4 |
| Hosting | Cloudflare Workers vía [@opennextjs/cloudflare](https://opennext.js.org/cloudflare) |
| Base de datos + Auth | Supabase (Postgres, RLS, Supabase Auth para el admin) |

## Estructura

```
axlsorios/
├── design/      # Handoff de diseño: prototipos .dc.html, tokens, screenshots
├── supabase/    # Migraciones SQL (esquema + seed del catálogo)
└── web/         # App Next.js (tienda + admin + landing)
```

## Puesta en marcha

### 1. Supabase
1. Crear un proyecto en [supabase.com](https://supabase.com) (región recomendada: `sa-east-1`, São Paulo — la más cercana a Perú).
2. En el **SQL Editor**, ejecutar [`supabase/migrations/0001_initial_schema.sql`](supabase/migrations/0001_initial_schema.sql). Crea el esquema (productos, pedidos, leads, campañas, staff), las políticas RLS y el seed con los 12 productos del catálogo.
3. Para el admin: crear tu usuario en **Authentication → Users** y luego insertarlo en la tabla `staff`:
   ```sql
   insert into staff (user_id) values ('<uuid-del-usuario>');
   ```

### 2. Variables de entorno
```bash
cd web
cp .env.example .env.local   # completar con los valores de Supabase (Settings → API)
```

### 3. Desarrollo local
```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

### 4. Deploy a Cloudflare
```bash
cd web
npx wrangler login                                        # una sola vez
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY         # secreto del servidor
npm run deploy
```
Las variables `NEXT_PUBLIC_*` van como `vars` en `wrangler.jsonc` o en el dashboard de Cloudflare.

## Modelo de datos (resumen)

- `categories` / `products` — catálogo; lectura pública (solo activos), gestión desde admin.
- `orders` / `order_items` — pedidos con numeración `AXL-####` automática (trigger). Se crean desde el servidor con service role; regla de negocio en BD: contraentrega solo para delivery Lima.
- `leads` — formulario de la landing.
- `campaigns` — la fecha `ends_at` alimenta el countdown de la landing (no hardcodear).
- `staff` — controla acceso al panel admin vía la función `is_staff()` en las políticas RLS.

## Decisiones y pendientes

- **Fotos de producto**: el cliente aún no tiene fotografía real. Los placeholders (caja de color + emoji) son lenguaje de diseño intencional y se mantienen hasta tener fotos (`products.image_url = null` ⇒ placeholder).
- **Sistema de color**: solo dos acentos — coral `#D9636B` + dorado `#C9A96A`. No introducir otros. Tokens ya configurados en `web/src/app/globals.css`.
- **Pagos**: fase 1 = confirmación manual (Yape/Plin + contraentrega Lima). Integración de pasarela de tarjetas (Culqi / Mercado Pago / Izipay) pendiente de decidir.
- **Leads**: hoy se guardan en Supabase; confirmar con el cliente si además quiere notificación (email / WhatsApp Business).
- **Carrito**: persistir en `localStorage` para sobrevivir recargas.

## Roadmap sugerido

1. ✅ Scaffold: Next.js + Cloudflare + Supabase, tokens de diseño, esquema BD
2. Tienda: catálogo + detalle de producto (datos desde Supabase)
3. Carrito + checkout (Server Action que crea el pedido y descuenta stock)
4. Panel admin: login (Supabase Auth) + dashboard/pedidos/productos/inventario
5. Landing de campaña + captura de leads
6. Deploy a Cloudflare Workers + dominio
7. Pasarela de pago con tarjeta (fase 2)
