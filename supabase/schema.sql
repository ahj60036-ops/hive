-- Hive: نسخة من تصميم قاعدة البيانات الحالية (بدون أي بيانات).
-- أُخذت بالقراءة فقط من مشروع Supabase بتاريخ 2026-12-28.
-- هذا الملف مرجع ونسخة احتياطية للتصميم، ومخصص لمشروع Supabase جديد وفارغ.
-- لا تشغّله على المشروع الحالي، فالجداول موجودة فيه أصلًا.

-- 1) الجداول
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'طالب' check (char_length(display_name) between 1 and 60),
  created_at timestamptz not null default now()
);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('رياضيات', 'فيزياء', 'كيمياء', 'أحياء', 'لغة عربية', 'لغة إنجليزية')),
  question_text text not null check (char_length(trim(question_text)) between 1 and 400),
  choices text[] not null check (
    cardinality(choices) = 4
    and array_position(choices, null) is null
    and array_position(choices, '') is null
  ),
  correct_index integer not null check (correct_index between 0 and 3),
  explanation text not null check (char_length(trim(explanation)) between 1 and 1000),
  author_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.exams (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('رياضيات', 'فيزياء', 'كيمياء', 'أحياء', 'لغة عربية', 'لغة إنجليزية')),
  title text not null check (char_length(trim(title)) between 1 and 100),
  exam_at timestamptz not null,
  created_by uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.weekly_scores (
  user_id uuid not null references auth.users (id) on delete cascade,
  week_start date not null,
  points integer not null default 0 check (points >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, week_start)
);

create table public.review_questions (
  user_id uuid not null references auth.users (id) on delete cascade,
  question_id uuid not null references public.questions (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

-- 2) الحماية على مستوى الصفوف
alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.exams enable row level security;
alter table public.weekly_scores enable row level security;
alter table public.review_questions enable row level security;

create policy "Members can read profiles" on public.profiles
  for select to authenticated using (true);
create policy "Users can update their profile" on public.profiles
  for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "Members can read questions" on public.questions
  for select to authenticated using (true);
create policy "Members can add their own questions" on public.questions
  for insert to authenticated with check (author_id = (select auth.uid()));
create policy "Authors can edit their own questions" on public.questions
  for update to authenticated using (author_id = (select auth.uid())) with check (author_id = (select auth.uid()));
create policy "Authors can delete their own questions" on public.questions
  for delete to authenticated using (author_id = (select auth.uid()));

create policy "Members can read exam dates" on public.exams
  for select to authenticated using (true);
create policy "Members can add exam dates" on public.exams
  for insert to authenticated with check (created_by = (select auth.uid()));
create policy "Authors can delete their exam dates" on public.exams
  for delete to authenticated using (created_by = (select auth.uid()));

-- النقاط والمراجعة تُكتب من خلال submit_quiz فقط.
create policy "Members can read weekly scores" on public.weekly_scores
  for select to authenticated using (true);

create policy "Users can read their own review questions" on public.review_questions
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can remove their own review questions" on public.review_questions
  for delete to authenticated using (user_id = (select auth.uid()));

-- صلاحيات Supabase الافتراضية كما هي حاليًا. سياسات RLS أعلاه هي التي تحدد الوصول الفعلي.
grant all on public.profiles, public.questions, public.exams, public.weekly_scores, public.review_questions
  to anon, authenticated, service_role;

-- 3) إنشاء ملف شخصي لكل حساب جديد
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'طالب')
  )
  on conflict (id) do nothing;
  return new;
end;
$function$;

create trigger create_profile_after_signup
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();

-- 4) تصحيح الاختبار وحفظ النقاط والأسئلة الخاطئة
create or replace function public.submit_quiz(p_question_ids uuid[], p_answers integer[])
returns integer
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_user_id uuid := auth.uid();
  v_week_start date := date_trunc('week', now() at time zone 'utc')::date;
  v_score integer;
begin
  if v_user_id is null then
    raise exception 'يجب تسجيل الدخول قبل حفظ النتيجة';
  end if;

  if coalesce(cardinality(p_question_ids), 0) <> 10
     or coalesce(cardinality(p_answers), 0) <> 10
     or array_position(p_question_ids, null) is not null
     or array_position(p_answers, null) is not null then
    raise exception 'يجب إرسال إجابات عشرة أسئلة';
  end if;

  if (select count(distinct submitted_id) from unnest(p_question_ids) as submitted(submitted_id)) <> 10 then
    raise exception 'لا يمكن تكرار السؤال في الاختبار';
  end if;

  if exists (select 1 from unnest(p_answers) as submitted(answer) where submitted.answer < 0 or submitted.answer > 3) then
    raise exception 'إحدى الإجابات غير صالحة';
  end if;

  if (select count(*) from public.questions q where q.id = any(p_question_ids)) <> 10 then
    raise exception 'بعض أسئلة الاختبار لم تعد موجودة';
  end if;

  select count(*)::integer
  into v_score
  from unnest(p_question_ids, p_answers) as submitted(question_id, answer)
  join public.questions q on q.id = submitted.question_id
  where q.correct_index = submitted.answer;

  insert into public.weekly_scores (user_id, week_start, points, updated_at)
  values (v_user_id, v_week_start, v_score, now())
  on conflict (user_id, week_start)
  do update set points = public.weekly_scores.points + excluded.points,
                updated_at = now();

  insert into public.review_questions (user_id, question_id)
  select v_user_id, submitted.question_id
  from unnest(p_question_ids, p_answers) as submitted(question_id, answer)
  join public.questions q on q.id = submitted.question_id
  where q.correct_index <> submitted.answer
  on conflict (user_id, question_id) do nothing;

  return v_score;
end;
$function$;

revoke execute on function public.submit_quiz(uuid[], integer[]) from public;
grant execute on function public.submit_quiz(uuid[], integer[]) to anon, authenticated, service_role;

-- 5) تفعيل RLS تلقائيًا لأي جدول جديد في public
create or replace function public.rls_auto_enable()
returns event_trigger
language plpgsql
security definer
set search_path to 'pg_catalog'
as $function$
declare
  cmd record;
  tbl name;
begin
  for cmd in
    select *
    from pg_event_trigger_ddl_commands()
    where command_tag in ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      and object_type in ('table','partitioned table')
  loop
    if cmd.schema_name is not null and cmd.schema_name in ('public') and cmd.schema_name not in ('pg_catalog','information_schema') and cmd.schema_name not like 'pg_toast%' and cmd.schema_name not like 'pg_temp%' then
      begin
        select c.relname into tbl from pg_catalog.pg_class c where c.oid = cmd.objid;
        execute format('alter table if exists %I.%I enable row level security', cmd.schema_name, tbl);
        raise log 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      exception
        when others then
          raise log 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      end;
    else
      raise log 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
    end if;
  end loop;
end;
$function$;

-- قد يكون هذا المشغّل موجودًا أصلًا في مشاريع Supabase الجديدة.
drop event trigger if exists ensure_rls;
create event trigger ensure_rls on ddl_command_end
  when tag in ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
  execute function public.rls_auto_enable();
