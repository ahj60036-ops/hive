-- ملفات الأعضاء الخاصة: صور وPDF. الملف نفسه في التخزين باسم «معرّف العضو/معرّف الملف»، وبياناته هنا.
create table public.files (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid references public.subjects (id) on delete set null,
  name text not null check (char_length(trim(name)) between 1 and 120),
  mime text not null check (mime in ('application/pdf', 'image/jpeg', 'image/png', 'image/webp')),
  size integer not null check (size between 1 and 10485760),
  -- يصبح true بعد وصول الملف كاملًا.
  ready boolean not null default false,
  created_at timestamptz not null default now()
);
create index files_user_id_created_at_idx on public.files (user_id, created_at desc);
create index files_subject_id_idx on public.files (subject_id);

alter table public.files enable row level security;
revoke all on public.files from anon, authenticated;
grant select, insert, delete on public.files to authenticated;
grant update (name, subject_id, ready) on public.files to authenticated;
grant all on public.files to service_role;
create policy "Users can read their own files" on public.files for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own files" on public.files for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can edit their own files" on public.files for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete their own files" on public.files for delete to authenticated using (user_id = (select auth.uid()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('files', 'files', false, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);

-- في مخطط غير متاح عبر الواجهة. يحسب المساحة الفعلية: 100 ميجا للعضو و900 ميجا للمشروع كله.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;
create function private.can_upload_file(p_path text)
returns boolean
language sql
stable
security definer
set search_path to ''
as $$
  select exists (
    select 1 from public.files f
    where f.user_id = auth.uid()
      and p_path = f.user_id::text || '/' || f.id::text
      and f.size + (select coalesce(sum((o.metadata ->> 'size')::bigint), 0) from storage.objects o
        where o.bucket_id = 'files' and o.name like auth.uid()::text || '/%') <= 104857600
      and f.size + (select coalesce(sum((o.metadata ->> 'size')::bigint), 0) from storage.objects o) <= 943718400
  );
$$;
revoke execute on function private.can_upload_file(text) from public, anon;
grant execute on function private.can_upload_file(text) to authenticated;

create policy "Members upload their own files" on storage.objects for insert to authenticated
  with check (bucket_id = 'files' and private.can_upload_file(name));
create policy "Members read their own files" on storage.objects for select to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Members delete their own files" on storage.objects for delete to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = (select auth.uid())::text);
