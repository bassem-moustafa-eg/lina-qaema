-- لينا: دخول حقيقي بكود يوصل على الإيميل (تُنفَّذ مرة واحدة في SQL Editor)
-- كل مستخدم عنده كود واحد شغال، الكود بيتولّد على السيرفر وبس، وبيتبعت على إيميله.

create table if not exists public.lina_login_codes (
    user_id uuid primary key references auth.users(id) on delete cascade,
    email text not null,
    code text not null,
    expires_at timestamptz not null,
    used boolean not null default false,
    created_at timestamptz not null default now()
);
alter table public.lina_login_codes enable row level security;

-- طلب كود جديد: السيرفر بيولّده وبيبعته، والتطبيق مش بيشوفه
create or replace function public.lina_code_issue()
returns text
language plpgsql security definer set search_path = public as $$
declare
    v_uid uuid := auth.uid();
    v_email text;
    v_code text;
begin
    if v_uid is null then raise exception 'not authenticated'; end if;
    select email into v_email from auth.users where id = v_uid;
    if v_email is null or position('@' in v_email) = 0 then return 'no-email'; end if;
    if exists (select 1 from public.lina_login_codes
                where user_id = v_uid and created_at > now() - interval '45 seconds') then
        return 'throttled';
    end if;
    v_code := lpad((floor(random() * 1000000))::int::text, 6, '0');
    insert into public.lina_login_codes (user_id, email, code, expires_at, used, created_at)
    values (v_uid, v_email, v_code, now() + interval '15 minutes', false, now())
    on conflict (user_id) do update
        set email = excluded.email, code = excluded.code,
            expires_at = excluded.expires_at, used = false, created_at = now();
    return 'sent';
end $$;
grant execute on function public.lina_code_issue() to authenticated;

-- التحقق: الكود صح، لسه في وقته، وما اتستخدمش قبل كده
create or replace function public.lina_code_check(p_code text)
returns text
language plpgsql security definer set search_path = public as $$
declare
    v_uid uuid := auth.uid();
    r public.lina_login_codes;
begin
    if v_uid is null then raise exception 'not authenticated'; end if;
    select * into r from public.lina_login_codes where user_id = v_uid;
    if not found then return 'no-code'; end if;
    if r.used then return 'used'; end if;
    if r.expires_at < now() then return 'expired'; end if;
    if r.code <> regexp_replace(coalesce(p_code, ''), '\D', '', 'g') then return 'wrong'; end if;
    update public.lina_login_codes set used = true where user_id = v_uid;
    return 'ok';
end $$;
grant execute on function public.lina_code_check(text) to authenticated;

-- بعت الكود على إيميل صاحبه (نفس مسار بريد الموقع)
-- مفتاح بريفو الحقيقي متسجّل في الدالة اللي على قاعدة البيانات بس، ومش بيتحفظ في الريبو.
create or replace function public.lina_code_notify()
returns trigger
language plpgsql security definer set search_path = public as $$
declare
    html text;
    payload jsonb;
begin
    html := '<div dir="rtl" style="font-family:system-ui,Segoe UI,Tahoma,sans-serif;text-align:right;color:#1b1b1b">'
         || '<h2 style="margin:0 0 8px">كود الدخول بتاع Lina</h2>'
         || '<p style="margin:0 0 12px">اكتب الكود ده في التطبيق عشان تدخل:</p>'
         || '<div style="font-size:32px;font-weight:800;letter-spacing:8px;background:#fdf1f5;border:1px solid #f3c9d7;border-radius:14px;padding:16px 22px;display:inline-block">' || new.code || '</div>'
         || '<p style="margin:14px 0 0">الكود صالح 15 دقيقة، وبيتستخدم مرة واحدة بس.</p>'
         || '<p style="margin:14px 0 0;color:#777;font-size:12px">لو مطلبتش الكود ده، متكتبهوش لحد، وخلّي بالك إن حد عنده إيميلك وباسوردك.</p>'
         || '</div>';
    payload := jsonb_build_object(
        'sender', jsonb_build_object('name', 'Lina', 'email', 'bassemmoustafa44@gmail.com'),
        'to', jsonb_build_array(jsonb_build_object('email', new.email)),
        'subject', 'كود الدخول بتاع Lina',
        'htmlContent', html
    );
    perform net.http_post(
        url := 'https://api.brevo.com/v3/smtp/email',
        headers := jsonb_build_object(
            'api-key', '<BREVO_API_KEY>',
            'Content-Type', 'application/json'
        ),
        body := payload
    );
    return new;
end $$;

drop trigger if exists lina_code_notify_trg on public.lina_login_codes;
create trigger lina_code_notify_trg
after insert or update of code on public.lina_login_codes
for each row execute function public.lina_code_notify();

select 'lina login codes ready' as result,
       (select count(*) from information_schema.tables where table_name = 'lina_login_codes') as tables,
       (select count(*) from pg_proc where proname in ('lina_code_issue','lina_code_check','lina_code_notify')) as functions;
