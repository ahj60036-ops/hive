-- هدف المذاكرة اليومي لكل عضو، في جدول مستقل لأن الأسماء في profiles يراها بقية الأعضاء.
create table public.study_goals (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  minutes smallint not null check (minutes between 10 and 720)
);
alter table public.study_goals enable row level security;
revoke all on public.study_goals from anon, authenticated;
grant select, insert, delete on public.study_goals to authenticated;
grant update (minutes) on public.study_goals to authenticated;
grant all on public.study_goals to service_role;
create policy "Users can read their own goal" on public.study_goals for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can set their own goal" on public.study_goals for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can change their own goal" on public.study_goals for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can remove their own goal" on public.study_goals for delete to authenticated using (user_id = (select auth.uid()));
