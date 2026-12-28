-- بطاقات يكتبها العضو بنفسه، ومهامه، وجلسات مذاكرته. كلها خاصة بصاحبها.
-- جدول flashcard_decks القديم يبقى كما هو ولم يعد مستخدمًا.

create table public.flashcards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  -- restrict: حذف المشرف لمادة لا يمسح بطاقات كتبها الأعضاء.
  subject_id uuid not null references public.subjects (id) on delete restrict,
  term smallint not null check (term in (1, 2)),
  lesson_id uuid references public.lessons (id) on delete set null,
  front text not null check (char_length(trim(front)) between 1 and 400),
  back text not null check (char_length(trim(back)) between 1 and 1000),
  known boolean not null default false,
  created_at timestamptz not null default now()
);
create index flashcards_user_id_idx on public.flashcards (user_id);
create index flashcards_subject_id_idx on public.flashcards (subject_id);
create index flashcards_lesson_id_idx on public.flashcards (lesson_id);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 200),
  subject_id uuid references public.subjects (id) on delete set null,
  due_date date,
  done_at timestamptz,
  created_at timestamptz not null default now()
);
create index tasks_user_id_idx on public.tasks (user_id);
create index tasks_subject_id_idx on public.tasks (subject_id);

-- المعرّف يأتي من التطبيق حتى لا تُحسب الجلسة مرتين إذا أُعيد إرسالها.
create table public.study_sessions (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid references public.subjects (id) on delete set null,
  minutes integer not null check (minutes between 1 and 180),
  ended_at timestamptz not null default now()
);
create index study_sessions_user_id_ended_at_idx on public.study_sessions (user_id, ended_at);
create index study_sessions_subject_id_idx on public.study_sessions (subject_id);

alter table public.flashcards enable row level security;
alter table public.tasks enable row level security;
alter table public.study_sessions enable row level security;
revoke all on public.flashcards, public.tasks, public.study_sessions from anon, authenticated;
grant select, insert, delete on public.flashcards, public.tasks, public.study_sessions to authenticated;
grant update (lesson_id, front, back, known) on public.flashcards to authenticated;
grant update (title, subject_id, due_date, done_at) on public.tasks to authenticated;
grant all on public.flashcards, public.tasks, public.study_sessions to service_role;

create policy "Users can read their own flashcards" on public.flashcards for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own flashcards" on public.flashcards for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can edit their own flashcards" on public.flashcards for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete their own flashcards" on public.flashcards for delete to authenticated using (user_id = (select auth.uid()));

create policy "Users can read their own tasks" on public.tasks for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own tasks" on public.tasks for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can edit their own tasks" on public.tasks for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete their own tasks" on public.tasks for delete to authenticated using (user_id = (select auth.uid()));

create policy "Users can read their own study sessions" on public.study_sessions for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own study sessions" on public.study_sessions for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can delete their own study sessions" on public.study_sessions for delete to authenticated using (user_id = (select auth.uid()));
