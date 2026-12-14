-- لينا: الشكاوي والاقتراحات (تُنفَّذ مرة واحدة في SQL Editor)
-- أي حد يبعت شكوى أو اقتراح، وصاحب التطبيق بس هو اللي يقراها من لوحة التحكم.

create table if not exists public.lina_feedback (
    id uuid primary key default gen_random_uuid(),
    kind text not null default 'complaint' check (kind in ('complaint','suggestion')),
    message text not null,
    contact text,
    user_name text,
    page text,
    user_id uuid references auth.users(id) on delete set null,
    created_at timestamptz not null default now()
);
alter table public.lina_feedback enable row level security;

drop policy if exists lina_feedback_insert on public.lina_feedback;
create policy lina_feedback_insert on public.lina_feedback
    for insert to anon, authenticated with check (true);

create or replace function public.lina_feedback_list()
returns setof public.lina_feedback
language sql security definer set search_path = public as $$
    select * from public.lina_feedback
    where public.lina_is_admin()
    order by created_at desc
    limit 200;
$$;
grant execute on function public.lina_feedback_list() to authenticated;
