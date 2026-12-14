-- القايمة المشتركة: البند بيبقى واحد للطرفين، وأي تغيير في السعر بيتسجل باسم اللي غيّره.
-- بيتنفّذ مرة واحدة من SQL Editor بحساب صاحب المشروع.

create extension if not exists pgcrypto;

-- ربط الحسابين: صاحب الكود + اللي دخّل الكود
create table if not exists public.lina_links (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  partner_id uuid references auth.users(id) on delete set null,
  code text not null,
  owner_name text,
  partner_name text,
  created_at timestamptz not null default now(),
  linked_at timestamptz
);
create unique index if not exists lina_links_code_key on public.lina_links (upper(code));
create index if not exists lina_links_owner_idx on public.lina_links (owner_id);
create index if not exists lina_links_partner_idx on public.lina_links (partner_id);

-- دالة: رقم الربط بتاع اللي داخل دلوقتي (null لو لسه مربوطش)
create or replace function public.lina_my_link()
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select l.id from public.lina_links l
  where l.owner_id = auth.uid() or l.partner_id = auth.uid()
  order by l.created_at desc
  limit 1;
$$;

-- البنود المشتركة: البند كامل في payload، والقراءة والكتابة للطرفين بس
create table if not exists public.lina_items (
  id text primary key,
  link_id uuid not null references public.lina_links(id) on delete cascade,
  updated_by uuid,
  updated_at timestamptz not null default now(),
  deleted boolean not null default false,
  payload jsonb not null
);
create index if not exists lina_items_link_idx on public.lina_items (link_id);

-- سجل تغيير الأسعار: مين غيّر السعر من كام لكام وامتى
create table if not exists public.lina_price_changes (
  id bigserial primary key,
  link_id uuid not null references public.lina_links(id) on delete cascade,
  item_id text not null,
  item_name text,
  from_price numeric,
  to_price numeric,
  changed_by uuid,
  changed_by_name text,
  changed_at timestamptz not null default now()
);
create index if not exists lina_price_changes_link_idx on public.lina_price_changes (link_id, changed_at desc);

alter table public.lina_links enable row level security;
alter table public.lina_items enable row level security;
alter table public.lina_price_changes enable row level security;

-- lina_links: كل واحد يشوف/يعدّل صفه هو بس
drop policy if exists lina_links_select on public.lina_links;
create policy lina_links_select on public.lina_links
  for select using (owner_id = auth.uid() or partner_id = auth.uid());

drop policy if exists lina_links_insert on public.lina_links;
create policy lina_links_insert on public.lina_links
  for insert with check (owner_id = auth.uid());

drop policy if exists lina_links_update on public.lina_links;
create policy lina_links_update on public.lina_links
  for update using (owner_id = auth.uid() or partner_id = auth.uid())
  with check (owner_id = auth.uid() or partner_id = auth.uid());

-- البنود: الطرفين بس
drop policy if exists lina_items_all on public.lina_items;
create policy lina_items_all on public.lina_items
  for all using (link_id = public.lina_my_link())
  with check (link_id = public.lina_my_link());

-- سجل الأسعار: الطرفين يقرأوا، والكتابة بالسيرفر (trigger) أو من صاحب التغيير
drop policy if exists lina_price_changes_select on public.lina_price_changes;
create policy lina_price_changes_select on public.lina_price_changes
  for select using (link_id = public.lina_my_link());

drop policy if exists lina_price_changes_insert on public.lina_price_changes;
create policy lina_price_changes_insert on public.lina_price_changes
  for insert with check (link_id = public.lina_my_link() and changed_by = auth.uid());

-- دخول كود الدعوة: أي حد داخل يقدر يقرا صف واحد بالكود وياربط نفسه بيه (مرة واحدة)
create or replace function public.lina_join_with_code(p_code text, p_name text default null)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_row public.lina_links;
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    return json_build_object('ok', false, 'error', 'no-session');
  end if;
  select * into v_row from public.lina_links
   where upper(code) = upper(trim(p_code))
   limit 1;
  if v_row.id is null then
    return json_build_object('ok', false, 'error', 'not-found');
  end if;
  if v_row.owner_id = v_uid then
    return json_build_object('ok', false, 'error', 'own-code');
  end if;
  if v_row.partner_id is not null and v_row.partner_id <> v_uid then
    return json_build_object('ok', false, 'error', 'taken');
  end if;
  update public.lina_links
     set partner_id = v_uid,
         partner_name = coalesce(p_name, partner_name),
         linked_at = coalesce(linked_at, now())
   where id = v_row.id;
  return json_build_object('ok', true, 'link_id', v_row.id, 'owner_name', v_row.owner_name);
end;
$$;

grant execute on function public.lina_my_link() to authenticated;
grant execute on function public.lina_join_with_code(text, text) to authenticated;
grant select, insert, update on public.lina_links to authenticated;
grant select, insert, update, delete on public.lina_items to authenticated;
grant select, insert on public.lina_price_changes to authenticated;
grant usage, select on sequence public.lina_price_changes_id_seq to authenticated;

-- تشغيل التحديث المباشر على جدول البنود (لو الجدول مضاف قبل كده مش هيحصل حاجة)
do $$
begin
  alter publication supabase_realtime add table public.lina_items;
exception when duplicate_object then null;
end $$;
