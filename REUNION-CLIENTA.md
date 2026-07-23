# Reunión con la clienta — Checklist

Guion para la reunión de presentación del demo y recolección de todo lo que falta
para dejar la tienda 100% lista para lanzar. Marca cada punto a medida que avanzas.

**Duración estimada:** ~1 hora.
**Lleva:** una laptop con internet (para mostrar el demo en vivo) y este documento.

---

## 1) Mostrarle el demo en vivo (10–15 min)
Abre en pestañas: la tienda, la landing y el panel.

- [ ] **Tienda** (`demo.axlsorios.workers.dev`): catálogo, buscar un producto, entrar a una **taza** → subir una foto + dedicatoria → **ver la vista previa del mockup** (el momento "wow") → agregar al carrito → checkout → botón de WhatsApp con el pedido.
- [ ] **Landing** (`/campana`): countdown, productos en promo, aplicar el cupón `AMIGOS20`.
- [ ] **Panel** (`/login`): dashboard, ver un pedido con su personalización y foto, crear/editar un producto, inventario.
- [ ] Botón flotante de WhatsApp y cómo se ve el link al compartirlo (foto + precio).

> Objetivo: que quede claro el valor y se entusiasme. Anota lo que le guste y lo que quiera cambiar.

---

## 2) Cuentas a crear (con ella, ~15 min) — desbloquean analítica y anuncios
Idealmente **a nombre de la clienta** (los datos y la cuenta publicitaria deben ser suyos).

- [ ] **Google Analytics (GA4)** → anota el **ID de medición** (formato `G-XXXXXXXX`). Sirve para saber cuánta gente visita y dónde abandona.
- [ ] **Meta Business Suite + Píxel** → anota el **ID del Píxel**. Imprescindible si va a hacer anuncios en Facebook/Instagram.
- [ ] (Opcional) **Resend** para emails de aviso de pedido → **mejor esperar al dominio** (sin dominio propio solo entrega al correo dueño de la cuenta).

**IDs recolectados:**
- GA4: `__________________`
- Píxel de Meta: `__________________`

---

## 3) Decisiones de negocio
- [ ] **Dominio propio** (~S/ 50–70/año): ¿lo compramos? Nombre deseado: `__________________` (ej. `axlsorios.pe`). *Desbloquea también el correo profesional `pedidos@dominio` y mejora el SEO.*
- [ ] **Pagos**: ¿seguimos con **Yape/Plin coordinado por WhatsApp** (gratis, funciona ya) o montamos **pasarela automática** (Izipay/Culqi — tiene costo)?
- [ ] **Campaña de lanzamiento**: ¿quiere correr una promo con la landing? Código: `________` · Descuento: `____%` · Fecha fin: `__________`.

---

## 4) Contenido y datos reales a recolectar
Esto reemplaza los datos de ejemplo actuales.

- [ ] **Fotos reales de los productos** (reemplazan las de Unsplash). Idealmente fondo limpio.
- [ ] **Catálogo real**, por producto: nombre, precio (S/), stock, categoría, y **si es personalizable** (y qué se personaliza: foto, texto, o ambos).
- [ ] **Datos del negocio para el pie de página** (hoy son de ejemplo):
  - [ ] Dirección / zona: `__________________`
  - [ ] Redes: Instagram `______` · Facebook `______` · TikTok `______`
  - [ ] Correo de contacto público: `__________________`
- [ ] **Logo** en alta calidad (ya hay uno; confirmar si es el definitivo).

---

## 5) Confirmar datos operativos (rápido)
- [ ] **WhatsApp del negocio**: +51 906 482 963 — ¿correcto? `Sí / cambiar a ______`
- [ ] **Correo para avisos de pedido**: Kellsarav.16@gmail.com — ¿correcto?
- [ ] **Números de Yape / Plin** para cobrar: `__________________`
- [ ] **Envíos y costos reales**: Lima S/10 · Provincia (Olva/Shalom) S/15 · Recojo gratis — ¿correcto?
- [ ] **Tiempos reales**: producción de un personalizado `____ días` · entrega Lima `____` · provincia `____`.

---

## 6) Validar los textos legales
Léanlos juntos (`/privacidad`, `/terminos`, `/envios`) — hoy son plantillas razonables.

- [ ] **Política de devoluciones/cambios**: confirmar (los personalizados no se devuelven salvo defecto).
- [ ] **Tiempos de entrega/producción** en la página de envíos.
- [ ] **Datos personales**: confirmar que está de acuerdo con cómo se tratan las fotos y datos.

---

## Después de la reunión (lo hago yo con lo recolectado)
1. Cargar el catálogo y fotos reales, y ajustar datos del footer/legales.
2. Conectar GA4 + Píxel de Meta (con los IDs).
3. Si compró dominio: conectarlo + activar el email de avisos (Resend).
4. Si decidió pasarela: montar los pagos automáticos.
5. Deploy final → **listo para lanzar y hacer campañas**.

---

### Resumen de lo que hay que salir con SÍ o NO
1. ¿Compramos dominio? → **SÍ / NO** (y nombre)
2. ¿Pagos automáticos o WhatsApp manual? → **AUTO / MANUAL**
3. ¿Corremos campaña de lanzamiento? → **SÍ / NO**
4. IDs de Analytics y Píxel → **recolectados**
5. Fotos y catálogo real → **entregados / fecha de entrega: ______**
