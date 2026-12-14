-- الأدمن: إيميل صاحب التطبيق أو أي حساب دوره admin (الحماية في قاعدة البيانات)
create or replace function public.lina_is_admin()
returns boolean
language sql security definer set search_path = public as $$
    select exists (
        select 1 from auth.users u
        left join public.profiles p on p.id = u.id
        where u.id = auth.uid()
          and (lower(u.email) = 'bassemmoustafa44@gmail.com' or coalesce(p.role,'user') = 'admin')
    );
$$;
grant execute on function public.lina_is_admin() to authenticated;
