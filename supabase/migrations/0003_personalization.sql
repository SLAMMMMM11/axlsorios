-- Fase 2.1 — Personalización de productos
-- Ejecutar en el SQL Editor de Supabase.

-- Marca qué productos se pueden personalizar (por defecto sí).
alter table products
  add column if not exists customizable boolean not null default true;

-- Guarda la personalización en cada línea del pedido.
alter table order_items
  add column if not exists custom_text text,
  add column if not exists custom_image_url text;
