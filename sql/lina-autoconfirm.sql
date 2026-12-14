-- لينا: تأكيد حساب لينا الجديد أوتوماتيك، لأن الإيميل بيتأكد بالكود اللي بينبعته
-- (بيأثر على حسابات لينا بس: اللي بيتسجل من التطبيق ومعاه app='lina' في البيانات، ومش بيلمس أي حساب تاني)

create or replace function public.lina_autoconfirm()
returns trigger
language plpgsql security definer set search_path = public as $$
begin
    if new.email_confirmed_at is null
       and coalesce(new.raw_user_meta_data->>'app', '') = 'lina' then
        update auth.users set email_confirmed_at = now() where id = new.id;
    end if;
    return new;
end $$;

drop trigger if exists lina_autoconfirm_trg on auth.users;
create trigger lina_autoconfirm_trg
after insert on auth.users
for each row execute function public.lina_autoconfirm();

-- الحساب التجريبي اللي اتجرب قبل ما الدالة تتضاف
update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now())
where email = 'bassemmoustafa44+lina1@gmail.com';

select 'autoconfirm ready' as result,
       (select count(*) from pg_proc where proname = 'lina_autoconfirm') as functions,
       (select email_confirmed_at is not null from auth.users where email = 'bassemmoustafa44+lina1@gmail.com') as test_account_confirmed;
