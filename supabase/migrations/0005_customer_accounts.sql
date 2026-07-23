-- Axlsorios — Cuentas de cliente (auth OPCIONAL)
-- Ejecutar en el SQL Editor de Supabase (una sola vez).
--
-- El checkout como invitado se mantiene: orders.user_id es NULL para invitados
-- y se llena solo cuando un cliente con sesión hace el pedido.
-- El staff (panel admin) se distingue por la tabla `staff` (migración 0001); un
-- cliente registrado NO es staff y no puede entrar a /admin.

-- ============================================================
-- 1) Perfil del cliente (nombre + teléfono). El email vive en auth.users.
-- ============================================================
create table profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  created_at timestamptz not null default now()
);

-- Crea el perfil automáticamente al registrarse (email o Google).
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, full_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      ''
    )
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ============================================================
-- 2) Direcciones guardadas (para checkout más rápido)
-- ============================================================
create table addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Casa',
  recipient_name text not null,
  phone text not null,
  delivery_type delivery_type not null default 'lima',
  address text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index idx_addresses_user on addresses(user_id);

-- ============================================================
-- 3) Favoritos / lista de deseos
-- ============================================================
create table favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

-- ============================================================
-- 4) Ligar pedidos al usuario (NULL = pedido de invitado)
-- ============================================================
alter table orders add column user_id uuid references auth.users(id) on delete set null;
create index idx_orders_user on orders(user_id);

-- ============================================================
-- RLS — cada cliente solo ve/gestiona lo suyo. El staff (is_staff) ya tiene
-- acceso total a orders/order_items por las políticas de la migración 0001.
-- ============================================================
alter table profiles enable row level security;
alter table addresses enable row level security;
alter table favorites enable row level security;

-- Perfil: el dueño lee/edita el suyo; el staff puede leer todos (para el panel).
create policy "own profile" on profiles for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "staff read profiles" on profiles for select using (is_staff());

-- Direcciones: solo el dueño.
create policy "own addresses" on addresses for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Favoritos: solo el dueño.
create policy "own favorites" on favorites for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Pedidos: el cliente lee los suyos (además del acceso de staff ya existente).
create policy "customer read own orders" on orders for select
  using (user_id = auth.uid());

-- Items del pedido: el cliente lee los items de sus propios pedidos.
create policy "customer read own order_items" on order_items for select
  using (
    exists (select 1 from orders o where o.id = order_id and o.user_id = auth.uid())
  );
