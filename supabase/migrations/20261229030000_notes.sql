-- ملاحظات العضو الخاصة. التقويم يعرض المواعيد والمهام الموجودة ولا يحتاج إلى جدول.
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid references public.subjects (id) on delete set null,
  title text not null check (char_length(trim(title)) between 1 and 120),
  body text not null default '' check (char_length(body) <= 20000),
  pinned boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index notes_user_id_updated_at_idx on public.notes (user_id, updated_at desc);
create index notes_subject_id_idx on public.notes (subject_id);

-- التثبيت لا يغيّر تاريخ آخر تعديل.
create function public.touch_note()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
revoke execute on function public.touch_note() from public, anon, authenticated;
create trigger touch_note before update of title, body on public.notes
  for each row execute function public.touch_note();

alter table public.notes enable row level security;
revoke all on public.notes from anon, authenticated;
grant select, insert, delete on public.notes to authenticated;
grant update (subject_id, title, body, pinned) on public.notes to authenticated;
grant all on public.notes to service_role;
create policy "Users can read their own notes" on public.notes for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own notes" on public.notes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can edit their own notes" on public.notes for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete their own notes" on public.notes for delete to authenticated using (user_id = (select auth.uid()));
