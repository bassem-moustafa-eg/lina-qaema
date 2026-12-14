-- لينا: كتالوج التجار (تُنفَّذ مرة واحدة في SQL Editor)
-- التاجر بيكتب منتجاته، والزائر بيقرأ المنتجات المنشورة بس. مفيش وصول مباشر للجداول.

create table if not exists public.merchant_shops (
    id uuid primary key default gen_random_uuid(),
    owner uuid references auth.users(id) on delete cascade,
    business_name text not null,
    category text not null check (category in ('furniture','appliances','makeup','halls','movers')),
    area text,
    city text,
    phone text,
    published boolean not null default false,
    created_at timestamptz not null default now()
);

create table if not exists public.merchant_products (
    id uuid primary key default gen_random_uuid(),
    shop_id uuid not null references public.merchant_shops(id) on delete cascade,
    name text not null,
    price numeric(12,2) not null default 0,
    delivery numeric(12,2) not null default 0,
    discount int not null default 0 check (discount >= 0 and discount <= 90),
    image_url text,
    note text,
    created_at timestamptz not null default now()
);

alter table public.merchant_shops enable row level security;
alter table public.merchant_products enable row level security;

-- صاحب المتجر بس يقدر يكتب/يعدّل متجره
drop policy if exists shops_owner_write on public.merchant_shops;
create policy shops_owner_write on public.merchant_shops
    for all to authenticated
    using (owner = auth.uid()) with check (owner = auth.uid());

drop policy if exists products_owner_write on public.merchant_products;
create policy products_owner_write on public.merchant_products
    for all to authenticated
    using (exists (select 1 from public.merchant_shops s where s.id = shop_id and s.owner = auth.uid()))
    with check (exists (select 1 from public.merchant_shops s where s.id = shop_id and s.owner = auth.uid()));

-- القراءة العامة للمتاجر المنشورة بس
drop policy if exists shops_public_read on public.merchant_shops;
create policy shops_public_read on public.merchant_shops
    for select to anon, authenticated using (published = true);

drop policy if exists products_public_read on public.merchant_products;
create policy products_public_read on public.merchant_products
    for select to anon, authenticated
    using (exists (select 1 from public.merchant_shops s where s.id = shop_id and s.published = true));

grant select on public.merchant_shops, public.merchant_products to anon, authenticated;
grant insert, update, delete on public.merchant_shops, public.merchant_products to authenticated;

-- الأدمن يقدر يوقف أي متجر
create or replace function public.lina_admin_set_shop_published(p_shop uuid, p_published boolean)
returns text language plpgsql security definer set search_path = public as $$
begin
    if not public.lina_is_admin() then
        raise exception 'forbidden';
    end if;
    update public.merchant_shops set published = p_published where id = p_shop;
    return 'ok';
end $$;

grant execute on function public.lina_admin_set_shop_published(uuid, boolean) to authenticated;
