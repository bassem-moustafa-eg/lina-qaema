-- لينا: صور الفواتير على Supabase Storage بدل المتصفح بس (تُنفَّذ مرة واحدة في SQL Editor)
-- البكت خاص، وكل مستخدم بيشوف ويكتب في فولدره هو بس (اسم الفولدر = auth.uid())

insert into storage.buckets (id, name, public)
values ('lina-invoices', 'lina-invoices', false)
on conflict (id) do nothing;

drop policy if exists "lina inv read" on storage.objects;
create policy "lina inv read" on storage.objects for select to authenticated
using (bucket_id = 'lina-invoices' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "lina inv write" on storage.objects;
create policy "lina inv write" on storage.objects for insert to authenticated
with check (bucket_id = 'lina-invoices' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "lina inv update" on storage.objects;
create policy "lina inv update" on storage.objects for update to authenticated
using (bucket_id = 'lina-invoices' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "lina inv delete" on storage.objects;
create policy "lina inv delete" on storage.objects for delete to authenticated
using (bucket_id = 'lina-invoices' and (storage.foldername(name))[1] = auth.uid()::text);
