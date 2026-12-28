-- المواد والوحدات والدروس وإنجاز كل عضو.
-- التعديل الوحيد على الموجود: قائمة المواد الثابتة في الأسئلة والمواعيد تصبح مرتبطة بجدول المواد.

create table public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (name = trim(name) and char_length(name) between 1 and 60),
  -- الفصول التي تُدرّس فيها المادة: ١ أو ٢ أو كلاهما. القائمة الفارغة تعني مادة مخفية تبقى أسئلتها في البنك.
  terms smallint[] not null default '{1,2}' check (terms in ('{}', '{1}', '{2}', '{1,2}')),
  position integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.units (
  id uuid primary key default gen_random_uuid(),
  subject_id uuid not null references public.subjects (id) on delete cascade,
  term smallint not null check (term in (1, 2)),
  name text not null check (char_length(trim(name)) between 1 and 120),
  position integer not null default 0,
  created_at timestamptz not null default now()
);
create index units_subject_id_idx on public.units (subject_id);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 120),
  position integer not null default 0,
  created_at timestamptz not null default now()
);
create index lessons_unit_id_idx on public.lessons (unit_id);

create table public.lesson_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id uuid not null references public.lessons (id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index lesson_progress_lesson_id_idx on public.lesson_progress (lesson_id);

insert into public.subjects (name, position) values
  ('رياضيات', 1), ('فيزياء', 2), ('كيمياء', 3), ('أحياء', 4), ('لغة عربية', 5), ('لغة إنجليزية', 6);

-- الحماية: الجميع يقرأ، والمشرف وحده يعدّل. إنجاز الدروس خاص بصاحبه.
alter table public.subjects enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
revoke all on public.subjects, public.units, public.lessons, public.lesson_progress from anon, authenticated;
grant select, insert, update, delete on public.subjects, public.units, public.lessons to authenticated;
grant select, insert, delete on public.lesson_progress to authenticated;
grant all on public.subjects, public.units, public.lessons, public.lesson_progress to service_role;

create policy "Members can read subjects" on public.subjects for select to authenticated using (true);
create policy "Admins can add subjects" on public.subjects for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit subjects" on public.subjects for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete subjects" on public.subjects for delete to authenticated using ((select public.is_admin()));

create policy "Members can read units" on public.units for select to authenticated using (true);
create policy "Admins can add units" on public.units for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit units" on public.units for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete units" on public.units for delete to authenticated using ((select public.is_admin()));

create policy "Members can read lessons" on public.lessons for select to authenticated using (true);
create policy "Admins can add lessons" on public.lessons for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can edit lessons" on public.lessons for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete lessons" on public.lessons for delete to authenticated using ((select public.is_admin()));

create policy "Users can read their own progress" on public.lesson_progress for select to authenticated using (user_id = (select auth.uid()));
create policy "Users can add their own progress" on public.lesson_progress for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users can remove their own progress" on public.lesson_progress for delete to authenticated using (user_id = (select auth.uid()));

-- لا تُحذف مادة فيها أسئلة أو مواعيد، وتغيير اسمها ينتقل إليها تلقائيًا.
alter table public.questions drop constraint questions_subject_check;
alter table public.exams drop constraint exams_subject_check;
alter table public.questions add constraint questions_subject_fkey
  foreign key (subject) references public.subjects (name) on update cascade on delete restrict;
alter table public.exams add constraint exams_subject_fkey
  foreign key (subject) references public.subjects (name) on update cascade on delete restrict;
create index questions_subject_idx on public.questions (subject);
create index exams_subject_idx on public.exams (subject);

-- مواد ثالث ثانوي، المسار العام. تغيير الاسم ينتقل إلى الأسئلة والمواعيد الموجودة.
update public.subjects set name = 'رياضيات 3' where name = 'رياضيات';
update public.subjects set name = 'فيزياء 3' where name = 'فيزياء';
update public.subjects set name = 'كيمياء 3', terms = '{1}' where name = 'كيمياء';
update public.subjects set name = 'إنجليزي 3', position = 4 where name = 'لغة إنجليزية';
insert into public.subjects (name, terms, position) values
  ('علوم الأرض والفضاء', '{1,2}', 5), ('التقنية الرقمية', '{1}', 6),
  ('الفقه', '{2}', 7), ('الجغرافيا', '{2}', 8), ('المواطنة الرقمية', '{2}', 9);
-- خارج قائمة المسار العام الحالية، فتُخفى ولا تُحذف حتى تبقى أسئلتها.
update public.subjects set terms = '{}', position = 90 where name in ('أحياء', 'لغة عربية');

-- ربط السؤال بدرس اختياري. حذف الدرس يُبقي السؤال في مادته.
alter table public.questions add column lesson_id uuid references public.lessons (id) on delete set null;
create index questions_lesson_id_idx on public.questions (lesson_id);

create function public.check_question_lesson()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  if new.lesson_id is not null and not exists (
    select 1 from public.lessons l
    join public.units u on u.id = l.unit_id
    join public.subjects s on s.id = u.subject_id
    where l.id = new.lesson_id and s.name = new.subject
  ) then
    raise exception 'الدرس لا يتبع المادة المختارة';
  end if;
  return new;
end;
$$;
create trigger check_question_lesson before insert or update of subject, lesson_id on public.questions
  for each row execute function public.check_question_lesson();

-- إضافة الدروس دفعة واحدة. تعمل بصلاحيات المستخدم، فسياسات الحماية أعلاه تمنع غير المشرف.
create function public.add_lessons(p_unit uuid, p_lessons text[])
returns integer
language plpgsql
set search_path to ''
as $$
declare
  v_count integer;
begin
  if cardinality(p_lessons) > 100 then
    raise exception 'أضف ١٠٠ درس على الأكثر في المرة الواحدة';
  end if;
  insert into public.lessons (unit_id, name, position)
  select p_unit, trim(item.name),
         coalesce((select max(position) from public.lessons where unit_id = p_unit), 0) + item.ord
  from unnest(p_lessons) with ordinality as item(name, ord)
  where trim(item.name) <> '';
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

create function public.add_unit(p_subject uuid, p_term smallint, p_name text, p_lessons text[] default '{}')
returns uuid
language plpgsql
set search_path to ''
as $$
declare
  v_unit uuid;
begin
  insert into public.units (subject_id, term, name, position)
  values (p_subject, p_term, trim(p_name),
          coalesce((select max(position) from public.units where subject_id = p_subject and term = p_term), 0) + 1)
  returning id into v_unit;
  perform public.add_lessons(v_unit, p_lessons);
  return v_unit;
end;
$$;
revoke execute on function public.add_lessons(uuid, text[]), public.add_unit(uuid, smallint, text, text[]), public.check_question_lesson() from public, anon;
grant execute on function public.add_lessons(uuid, text[]), public.add_unit(uuid, smallint, text, text[]) to authenticated;
