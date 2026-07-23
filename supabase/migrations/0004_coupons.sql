-- Cupones reales: el código de la campaña descuenta de verdad en el checkout.
-- Ejecutar en el SQL Editor de Supabase.

-- % de descuento configurable por campaña (antes hardcodeado en la landing)
alter table campaigns
  add column if not exists discount_percent int not null default 20
    check (discount_percent between 1 and 90);

-- Registro del descuento aplicado en cada pedido
alter table orders
  add column if not exists discount_code text,
  add column if not exists discount numeric(10,2) not null default 0;
