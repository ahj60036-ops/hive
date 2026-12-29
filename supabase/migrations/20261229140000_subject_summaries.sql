-- ملخصات المواد: يقرؤها كل الأعضاء، ويضيفها ويعدّلها المشرف فقط. الملف الأصلي اختياري وفي تخزين خاص.
create table public.subject_summaries (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects (id) on delete restrict,
  term smallint not null check (term in (1, 2)),
  title text not null check (char_length(trim(title)) between 1 and 120),
  body text not null default '' check (char_length(body) <= 100000),
  file_path text unique check (char_length(file_path) between 1 and 200),
  file_mime text check (file_mime in ('application/pdf', 'image/jpeg', 'image/png', 'image/webp')),
  file_size integer check (file_size between 1 and 20971520),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (num_nonnulls(file_path, file_mime, file_size) in (0, 3)),
  check (trim(body) <> '' or file_path is not null)
);
create index subject_summaries_subject_term_idx on public.subject_summaries (subject_id, term, created_at);
create trigger touch_summary before update on public.subject_summaries
  for each row execute function public.touch_note();

alter table public.subject_summaries enable row level security;
revoke all on public.subject_summaries from anon, authenticated;
grant select, insert, delete on public.subject_summaries to authenticated;
grant update (title, body, file_path, file_mime, file_size) on public.subject_summaries to authenticated;
grant all on public.subject_summaries to service_role;
create policy "Members can read summaries" on public.subject_summaries for select to authenticated using (true);
create policy "Admins can add summaries" on public.subject_summaries for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit summaries" on public.subject_summaries for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete summaries" on public.subject_summaries for delete to authenticated using ((select public.is_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('summaries', 'summaries', false, 20971520, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
create policy "Members read summary files" on storage.objects for select to authenticated using (bucket_id = 'summaries');
create policy "Admins upload summary files" on storage.objects for insert to authenticated with check (bucket_id = 'summaries' and (select public.is_admin()));
create policy "Admins delete summary files" on storage.objects for delete to authenticated using (bucket_id = 'summaries' and (select public.is_admin()));
