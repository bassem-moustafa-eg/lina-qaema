-- لينا: لينك مشاركة للقراءة فقط (تُنفَّذ مرة واحدة في SQL Editor)
-- القايمة بتترفع في صف واحد بلينك طويل عشوائي، واللي معاه اللينك يقراها من غير تعديل.
-- مفيش أي صلاحية مباشرة على الجدول: كل الوصول من خلال دوال SECURITY DEFINER.

create table if not exists public.lina_shares (
    token text primary key,
    owner uuid not null references auth.users(id) on delete cascade,
    title text,
    payload jsonb not null default '{}'::jsonb,
    revoked boolean not null default false,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);
create index if not exists lina_shares_owner_idx on public.lina_shares(owner);
alter table public.lina_shares enable row level security;

-- صاحب القايمة بس: ينشئ لينك أو يحدّث نفس اللينك (اللينك بيفضل ثابت)
create or replace function public.lina_share_push(p_title text, p_payload jsonb)
returns text
language plpgsql security definer set search_path = public as $$
declare
    v_uid uuid := auth.uid();
    v_tok text;
begin
    if v_uid is null then raise exception 'not authenticated'; end if;
    if p_payload is null then raise exception 'empty payload'; end if;
    if pg_column_size(p_payload) > 200000 then raise exception 'payload too big'; end if;

    select s.token into v_tok
      from public.lina_shares s
     where s.owner = v_uid and s.revoked = false
     order by s.created_at desc
     limit 1;

    if v_tok is null then
        v_tok := substr(md5(random()::text || clock_timestamp()::text || v_uid::text), 1, 18);
        insert into public.lina_shares (token, owner, title, payload)
        values (v_tok, v_uid, left(coalesce(p_title, ''), 120), p_payload);
    else
        update public.lina_shares
           set title = left(coalesce(p_title, ''), 120),
               payload = p_payload,
               updated_at = now()
         where token = v_tok;
    end if;
    return v_tok;
end $$;
grant execute on function public.lina_share_push(text, jsonb) to authenticated;

-- أي حد معاه اللينك (من غير حساب) يقرا القايمة، وبس
create or replace function public.lina_share_read(p_token text)
returns table (title text, payload jsonb, updated_at timestamptz)
language sql security definer set search_path = public as $$
    select s.title, s.payload, s.updated_at
      from public.lina_shares s
     where s.token = p_token and s.revoked = false
     limit 1;
$$;
grant execute on function public.lina_share_read(text) to anon, authenticated;

-- صاحب القايمة يعرف اللينك الشغال بتاعه
create or replace function public.lina_share_mine()
returns table (token text, title text, updated_at timestamptz)
language sql security definer set search_path = public as $$
    select s.token, s.title, s.updated_at
      from public.lina_shares s
     where s.owner = auth.uid() and s.revoked = false
     order by s.created_at desc
     limit 1;
$$;
grant execute on function public.lina_share_mine() to authenticated;

-- إلغاء اللينك: بعدها مفيش حد يقرا منه
create or replace function public.lina_share_revoke(p_token text)
returns text
language plpgsql security definer set search_path = public as $$
declare
    v_uid uuid := auth.uid();
begin
    if v_uid is null then raise exception 'not authenticated'; end if;
    update public.lina_shares
       set revoked = true, updated_at = now()
     where token = p_token and owner = v_uid;
    if not found then return 'not-found'; end if;
    return 'ok';
end $$;
grant execute on function public.lina_share_revoke(text) to authenticated;

select 'lina_shares ready' as result,
       (select count(*) from information_schema.tables where table_name = 'lina_shares') as tables,
       (select count(*) from pg_proc where proname in ('lina_share_push','lina_share_read','lina_share_mine','lina_share_revoke')) as functions;
