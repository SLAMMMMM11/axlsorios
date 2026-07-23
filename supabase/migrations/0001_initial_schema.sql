-- Axlsorios — esquema inicial
-- Ejecutar en el SQL Editor de Supabase (o con `supabase db push` si usas la CLI).

-- ============================================================
-- Tipos
-- ============================================================
create type delivery_type as enum ('lima', 'provincia', 'recojo');
create type payment_method as enum ('yape', 'tarjeta', 'contraentrega');
create type order_status as enum ('pendiente', 'enviado', 'entregado', 'cancelado');

-- ============================================================
-- Tablas
-- ============================================================
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  emoji text not null,
  tint_color text not null,
  position int not null default 0
);

create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id),
  slug text not null unique,
  name text not null,
  description text not null default '',
  price numeric(10,2) not null check (price >= 0),
  tag text,                          -- 'Personalizable' | 'Set x2' | 'Nuevo' | 'Eco' | 'Mayoreo'
  stock int not null default 0 check (stock >= 0),
  active boolean not null default true,
  featured boolean not null default false,
  image_url text,                    -- null => placeholder emoji (aún no hay fotos reales)
  created_at timestamptz not null default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  delivery_type delivery_type not null,
  address text,                      -- obligatoria salvo recojo en tienda (se valida en la app)
  payment_method payment_method not null,
  status order_status not null default 'pendiente',
  subtotal numeric(10,2) not null,
  shipping numeric(10,2) not null,
  total numeric(10,2) not null,
  created_at timestamptz not null default now(),
  -- contraentrega solo aplica a delivery en Lima (regla del negocio)
  constraint contraentrega_solo_lima
    check (payment_method <> 'contraentrega' or delivery_type = 'lima')
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid not null references products(id),
  product_name text not null,        -- snapshot: el nombre puede cambiar después
  unit_price numeric(10,2) not null,
  qty int not null check (qty > 0),
  line_total numeric(10,2) not null
);

create table leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp text not null,
  campaign_slug text,
  created_at timestamptz not null default now()
);

create table campaigns (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  discount_code text,
  ends_at timestamptz not null,      -- el countdown de la landing lee esta fecha
  active boolean not null default false
);

-- Perfiles de staff: solo quienes estén aquí pueden usar el panel admin.
-- Se llena manualmente (o con trigger) después de crear el usuario en Supabase Auth.
create table staff (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin',
  created_at timestamptz not null default now()
);

create index idx_products_category on products(category_id);
create index idx_orders_status on orders(status);
create index idx_orders_created on orders(created_at desc);
create index idx_order_items_order on order_items(order_id);

-- ============================================================
-- Numeración de pedidos: AXL-0001, AXL-0002, ...
-- ============================================================
create sequence order_number_seq start 1;

create or replace function assign_order_number()
returns trigger
language plpgsql
as $$
begin
  new.order_number := 'AXL-' || lpad(nextval('order_number_seq')::text, 4, '0');
  return new;
end;
$$;

create trigger trg_assign_order_number
  before insert on orders
  for each row
  when (new.order_number is null or new.order_number = '')
  execute function assign_order_number();

-- ============================================================
-- RLS — deny por defecto; lectura pública solo de catálogo/campañas.
-- Los pedidos y leads se crean desde el servidor (service role, salta RLS).
-- El staff autenticado lee/gestiona todo desde el panel admin.
-- ============================================================
alter table categories enable row level security;
alter table products enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table leads enable row level security;
alter table campaigns enable row level security;
alter table staff enable row level security;

create or replace function is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from staff where user_id = auth.uid());
$$;

-- Lectura pública del catálogo (solo activos) y campañas activas
create policy "public read categories" on categories for select using (true);
create policy "public read active products" on products for select using (active = true);
create policy "public read active campaigns" on campaigns for select using (active = true);

-- Staff: acceso total desde el panel admin
create policy "staff all categories" on categories for all using (is_staff()) with check (is_staff());
create policy "staff all products" on products for all using (is_staff()) with check (is_staff());
create policy "staff all orders" on orders for all using (is_staff()) with check (is_staff());
create policy "staff all order_items" on order_items for all using (is_staff()) with check (is_staff());
create policy "staff all leads" on leads for all using (is_staff()) with check (is_staff());
create policy "staff all campaigns" on campaigns for all using (is_staff()) with check (is_staff());
create policy "staff read staff" on staff for select using (is_staff());

-- ============================================================
-- Seed: catálogo del prototipo (design/Axlsorios-Tienda.dc.html)
-- Stock inicial referencial — ajustar con inventario real.
-- ============================================================
insert into categories (slug, name, emoji, tint_color, position) values
  ('tazas',       'Tazas',       '☕',  '#F7DEE1', 1),
  ('cuadros',     'Cuadros',     '🖼️', '#F3E7D6', 2),
  ('lapiceros',   'Lapiceros',   '✒️', '#E4E9DD', 3),
  ('corporativo', 'Corporativo', '🏢',  '#E3E6F3', 4);

insert into products (category_id, slug, name, description, price, tag, stock, featured)
select c.id, p.slug, p.name, p.description, p.price, p.tag, p.stock, p.featured
from (values
  ('tazas',       'taza-eres-mi-persona-favorita', 'Taza "Eres mi persona favorita"', 'Cerámica blanca 11oz con dedicatoria a color.',        29.90, 'Personalizable', 40, true),
  ('tazas',       'taza-magica-con-foto',          'Taza mágica con foto',            'Cambia de color con líquido caliente.',                 34.90, 'Personalizable', 35, true),
  ('tazas',       'taza-pareja-x2',                'Taza pareja x2',                  'Diseño a juego para regalar en pareja.',                49.90, 'Set x2',         20, false),
  ('cuadros',     'cuadro-familiar-a4',            'Cuadro familiar A4',              'Impresión + marco de madera, tu foto favorita.',        45.00, 'Personalizable', 25, true),
  ('cuadros',     'cuadro-mapa-de-estrellas',      'Cuadro mapa de estrellas',        'El cielo de una fecha especial.',                       59.00, 'Personalizable', 18, false),
  ('cuadros',     'cuadro-frase-motivacional',     'Cuadro frase motivacional',       'Tipografía minimalista, varios tamaños.',               39.00, 'Nuevo',          30, false),
  ('lapiceros',   'lapicero-grabado-laser',        'Lapicero grabado láser',          'Metálico, grabado con nombre o logo.',                  19.90, 'Personalizable', 100, true),
  ('lapiceros',   'set-lapicero-libreta',          'Set lapicero + libreta',          'Ideal para regalo corporativo.',                        38.00, 'Set x2',         50, false),
  ('lapiceros',   'lapicero-ecologico-bambu',      'Lapicero ecológico bambú',        'Cuerpo de bambú, tinta negra.',                         15.90, 'Eco',            80, false),
  ('corporativo', 'kit-corporativo-50-unid',       'Kit corporativo 50 unid.',        'Lapiceros grabados con el logo de tu empresa.',        890.00, 'Mayoreo',        10, false),
  ('corporativo', 'tazas-corporativas-x25',        'Tazas corporativas x25',          'Merchandising para eventos y clientes.',               650.00, 'Mayoreo',        10, false),
  ('corporativo', 'combo-bienvenida-empleado',     'Combo bienvenida empleado',       'Taza + lapicero + libreta personalizados.',             45.00, 'Mayoreo',        30, false)
) as p(category_slug, slug, name, description, price, tag, stock, featured)
join categories c on c.slug = p.category_slug;
