-- لينا: دعوات الشريك + صلاحيات الأدمن (تُنفَّذ مرة واحدة في SQL Editor)
-- كل الوصول من خلال دوال SECURITY DEFINER، من غير أي صلاحية مباشرة على الجداول.

alter table public.profiles add column if not exists role text not null default 'user';
alter table public.profiles add column if not exists suspended boolean not null default false;

create table if not exists public.partner_invites (
    code text primary key,
    owner_name text,
    partner_name text,
    partner_phone text,
    accepted_by uuid references auth.users(id) on delete set null,
    accepted_at timestamptz,
    created_at timestamptz not null default now()
);
alter table public.partner_invites enable row level security;

create or replace function public.lina_create_invite(
    p_code text, p_partner_name text, p_partner_phone text, p_owner_name text
) returns text
language plpgsql security definer set search_path = public as $$
begin
    if p_code is null or length(p_code) < 6 then
        raise exception 'code too short';
    end if;
    insert into public.partner_invites (code, owner_name, partner_name, partner_phone)
    values (p_code, left(coalesce(p_owner_name,''), 80), left(coalesce(p_partner_name,''), 80), left(coalesce(p_partner_phone,''), 20))
    on conflict (code) do nothing;
    return p_code;
end $$;

create or replace function public.lina_read_invite(p_code text)
returns table (code text, owner_name text, partner_name text, accepted boolean)
language sql security definer set search_path = public as $$
    select i.code, i.owner_name, i.partner_name, (i.accepted_by is not null)
    from public.partner_invites i
    where i.code = p_code
    limit 1;
$$;

create or replace function public.lina_accept_invite(p_code text)
returns text
language plpgsql security definer set search_path = public as $$
declare
    uid uuid := auth.uid();
begin
    if uid is null then
        raise exception 'not authenticated';
    end if;
    update public.partner_invites
       set accepted_by = uid, accepted_at = now()
     where code = p_code and accepted_by is null;
    if not found then
        return 'not-found-or-used';
    end if;
    return 'ok';
end $$;

create or replace function public.lina_is_admin()
returns boolean
language sql security definer set search_path = public as $$
    select exists (
        select 1 from auth.users u
        where u.id = auth.uid()
          and lower(u.email) = 'bassemmoustafa44@gmail.com'
    );
$$;

create or replace function public.lina_admin_overview()
returns table (id uuid, email text, display_name text, role text, suspended boolean, created_at timestamptz)
language plpgsql security definer set search_path = public as $$
begin
    if not public.lina_is_admin() then
        raise exception 'forbidden';
    end if;
    return query
        select u.id, u.email::text, p.display_name, coalesce(p.role,'user'), coalesce(p.suspended,false), u.created_at
        from auth.users u
        left join public.profiles p on p.id = u.id
        order by u.created_at desc
        limit 200;
end $$;

create or replace function public.lina_admin_set_suspended(p_user uuid, p_suspended boolean)
returns text
language plpgsql security definer set search_path = public as $$
begin
    if not public.lina_is_admin() then
        raise exception 'forbidden';
    end if;
    insert into public.profiles (id, suspended) values (p_user, p_suspended)
    on conflict (id) do update set suspended = excluded.suspended;
    return 'ok';
end $$;

revoke all on public.partner_invites from anon, authenticated;
grant execute on function public.lina_create_invite(text, text, text, text) to anon, authenticated;
grant execute on function public.lina_read_invite(text) to anon, authenticated;
grant execute on function public.lina_accept_invite(text) to authenticated;
grant execute on function public.lina_is_admin() to authenticated;
grant execute on function public.lina_admin_overview() to authenticated;
grant execute on function public.lina_admin_set_suspended(uuid, boolean) to authenticated;
