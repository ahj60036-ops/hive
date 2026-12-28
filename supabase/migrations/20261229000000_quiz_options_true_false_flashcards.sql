-- أسئلة صح وخطأ، واختبار بأي عدد، ونقطة واحدة لكل سؤال في الأسبوع، والفلاش كاردز.

-- ١) السؤال إما بأربعة خيارات أو صح وخطأ.
alter table public.questions drop constraint questions_choices_check;
alter table public.questions add constraint questions_choices_check check (
  (cardinality(choices) = 4 and array_position(choices, null) is null and array_position(choices, '') is null)
  or (choices = array['صح', 'خطأ'] and correct_index <= 1)
);

-- ٢) الأسئلة التي احتُسبت نقطتها هذا الأسبوع. لا يصل إليها إلا الدالة أدناه.
create table public.weekly_question_points (
  user_id uuid not null references auth.users (id) on delete cascade,
  week_start date not null,
  question_id uuid not null references public.questions (id) on delete cascade,
  primary key (user_id, week_start, question_id)
);
create index weekly_question_points_question_id_idx on public.weekly_question_points (question_id);
alter table public.weekly_question_points enable row level security;
revoke all on public.weekly_question_points from anon, authenticated;
grant all on public.weekly_question_points to service_role;

create function public.finish_quiz(p_question_ids uuid[], p_answers integer[])
returns json
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'utc')::date;
  v_total integer := coalesce(cardinality(p_question_ids), 0);
  v_score integer;
  v_points integer;
begin
  if v_user_id is null then
    raise exception 'يجب تسجيل الدخول قبل حفظ النتيجة';
  end if;
  if v_total not between 1 and 100
     or coalesce(cardinality(p_answers), 0) <> v_total
     or array_position(p_question_ids, null) is not null
     or array_position(p_answers, null) is not null then
    raise exception 'إجابات الاختبار غير مكتملة';
  end if;
  if (select count(distinct s.id) from unnest(p_question_ids) as s(id)) <> v_total then
    raise exception 'لا يمكن تكرار السؤال في الاختبار';
  end if;
  if (select count(*) from public.questions q where q.id = any(p_question_ids)) <> v_total then
    raise exception 'بعض أسئلة الاختبار لم تعد موجودة';
  end if;
  if exists (
    select 1 from unnest(p_question_ids, p_answers) as s(id, answer)
    join public.questions q on q.id = s.id
    where s.answer < 0 or s.answer >= cardinality(q.choices)
  ) then
    raise exception 'إحدى الإجابات غير صالحة';
  end if;

  select count(*)::integer into v_score
  from unnest(p_question_ids, p_answers) as s(id, answer)
  join public.questions q on q.id = s.id
  where q.correct_index = s.answer;

  insert into public.weekly_question_points (user_id, week_start, question_id)
  select v_user_id, v_week_start, q.id
  from unnest(p_question_ids, p_answers) as s(id, answer)
  join public.questions q on q.id = s.id
  where q.correct_index = s.answer
  on conflict do nothing;
  get diagnostics v_points = row_count;

  insert into public.weekly_scores (user_id, week_start, points, updated_at)
  values (v_user_id, v_week_start, v_points, now())
  on conflict (user_id, week_start)
  do update set points = public.weekly_scores.points + excluded.points, updated_at = now();

  insert into public.review_questions (user_id, question_id)
  select v_user_id, q.id
  from unnest(p_question_ids, p_answers) as s(id, answer)
  join public.questions q on q.id = s.id
  where q.correct_index <> s.answer
  on conflict (user_id, question_id) do nothing;

  return json_build_object('score', v_score, 'points', v_points);
end;
$$;
revoke execute on function public.finish_quiz(uuid[], integer[]) from public, anon;
grant execute on function public.finish_quiz(uuid[], integer[]) to authenticated;

-- الصفحات القديمة المفتوحة تبقى تعمل، وبطريقة النقاط الجديدة نفسها.
create or replace function public.submit_quiz(p_question_ids uuid[], p_answers integer[])
returns integer
language sql
security definer
set search_path to ''
as $$ select (public.finish_quiz(p_question_ids, p_answers) ->> 'score')::integer $$;
revoke execute on function public.submit_quiz(uuid[], integer[]) from public, anon;
grant execute on function public.submit_quiz(uuid[], integer[]) to authenticated;

-- ٣) مجموعات الفلاش كاردز، خاصة بصاحبها.
create table public.flashcard_decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete cascade,
  term smallint not null check (term in (1, 2)),
  title text not null check (char_length(trim(title)) between 1 and 200),
  question_ids uuid[] not null check (cardinality(question_ids) between 1 and 200 and array_position(question_ids, null) is null),
  known_ids uuid[] not null default '{}' check (cardinality(known_ids) <= 200),
  created_at timestamptz not null default now()
);
create index flashcard_decks_user_id_idx on public.flashcard_decks (user_id);
create index flashcard_decks_subject_id_idx on public.flashcard_decks (subject_id);
alter table public.flashcard_decks enable row level security;
revoke all on public.flashcard_decks from anon, authenticated;
grant select, insert, delete on public.flashcard_decks to authenticated;
grant update (known_ids) on public.flashcard_decks to authenticated;
grant all on public.flashcard_decks to service_role;
create policy "Users can read their own decks" on public.flashcard_decks for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own decks" on public.flashcard_decks for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can update their own decks" on public.flashcard_decks for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "Users can delete their own decks" on public.flashcard_decks for delete to authenticated using (user_id = (select auth.uid()));
