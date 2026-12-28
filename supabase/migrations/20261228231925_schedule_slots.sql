-- جدولي: جلسات مذاكرة أسبوعية متكررة، خاصة بصاحبها.
create table public.schedule_slots (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid references public.subjects (id) on delete set null,
  -- 0 الأحد إلى 6 السبت، بتوقيت جهاز العضو.
  weekday smallint not null check (weekday between 0 and 6),
  starts_at time not null,
  minutes smallint not null check (minutes between 5 and 180),
  created_at timestamptz not null default now()
);
create index schedule_slots_user_id_idx on public.schedule_slots (user_id);
create index schedule_slots_subject_id_idx on public.schedule_slots (subject_id);

alter table public.schedule_slots enable row level security;
revoke all on public.schedule_slots from anon, authenticated;
grant select, insert, delete on public.schedule_slots to authenticated;
grant update (subject_id, weekday, starts_at, minutes) on public.schedule_slots to authenticated;
grant all on public.schedule_slots to service_role;
create policy "Users can read their own schedule" on public.schedule_slots for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add to their own schedule" on public.schedule_slots for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can edit their own schedule" on public.schedule_slots for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete from their own schedule" on public.schedule_slots for delete to authenticated using (user_id = (select auth.uid()));
