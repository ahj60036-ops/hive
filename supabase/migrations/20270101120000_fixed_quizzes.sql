-- اختبارات ثابتة: أسئلة محددة بترتيب محدد ومقسومة إلى أقسام. الأسئلة نفسها في بنك الأسئلة.
create table public.fixed_quizzes (
  id uuid primary key default gen_random_uuid(),
  title text not null unique check (char_length(trim(title)) between 1 and 120),
  subject_id uuid references public.subjects (id) on delete set null,
  created_at timestamptz not null default now()
);
create table public.fixed_quiz_questions (
  quiz_id uuid not null references public.fixed_quizzes (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  position integer not null,
  section text not null default '',
  primary key (quiz_id, question_id),
  unique (quiz_id, position)
);
create index fixed_quiz_questions_question_id_idx on public.fixed_quiz_questions (question_id);
create index fixed_quizzes_subject_id_idx on public.fixed_quizzes (subject_id);

-- الأعضاء يقرؤونها فقط.
alter table public.fixed_quizzes enable row level security;
alter table public.fixed_quiz_questions enable row level security;
revoke all on public.fixed_quizzes, public.fixed_quiz_questions from anon, authenticated;
grant select on public.fixed_quizzes, public.fixed_quiz_questions to authenticated;
grant all on public.fixed_quizzes, public.fixed_quiz_questions to service_role;
create policy "Members can read fixed quizzes" on public.fixed_quizzes for select to authenticated using (true);
create policy "Members can read fixed quiz questions" on public.fixed_quiz_questions for select to authenticated using (true);

-- الاختبار الثابت قد يتجاوز ١٠٠ سؤال.
alter table public.quiz_attempts drop constraint quiz_attempts_total_check;
alter table public.quiz_attempts add constraint quiz_attempts_total_check check (total between 1 and 300);
create or replace function public.finish_quiz(p_question_ids uuid[], p_answers integer[])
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
  v_attempt uuid;
begin
  if v_user_id is null then
    raise exception 'يجب تسجيل الدخول قبل حفظ النتيجة';
  end if;
  if v_total not between 1 and 300
     or coalesce(cardinality(p_answers), 0) <> v_total
     or array_position(p_question_ids, null) is not null then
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
  where q.correct_index is distinct from s.answer
  on conflict (user_id, question_id) do nothing;

  insert into public.quiz_attempts (user_id, subject, total, score, points, details)
  select v_user_id,
         case when count(distinct q.subject) = 1 then min(q.subject) end,
         v_total, v_score, v_points,
         jsonb_agg(jsonb_build_object(
           'subject', q.subject, 'question', q.question_text, 'choices', q.choices,
           'correct', q.correct_index, 'answer', s.answer, 'explanation', q.explanation
         ) order by s.ord)
  from unnest(p_question_ids, p_answers) with ordinality as s(id, answer, ord)
  join public.questions q on q.id = s.id
  returning id into v_attempt;

  return json_build_object('score', v_score, 'points', v_points, 'attempt_id', v_attempt);
end;
$$;
