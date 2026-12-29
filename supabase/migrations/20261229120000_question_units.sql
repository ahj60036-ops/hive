-- ربط السؤال بوحدة، حتى يختار العضو اختبارًا من وحدة معينة. حذف الوحدة يُبقي السؤال في مادته.
alter table public.questions add column unit_id uuid references public.units (id) on delete set null;
create index questions_unit_id_idx on public.questions (unit_id);
update public.questions q set unit_id = l.unit_id from public.lessons l where l.id = q.lesson_id;

create or replace function public.check_question_lesson()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  -- وحدة الدرس هي وحدة السؤال دائمًا.
  if new.lesson_id is not null then
    select u.id into new.unit_id
    from public.lessons l
    join public.units u on u.id = l.unit_id
    join public.subjects s on s.id = u.subject_id
    where l.id = new.lesson_id and s.name = new.subject;
    if not found then
      -- الدرس نفسه قيد الحذف مع وحدته، فيبقى السؤال في مادته.
      if tg_op = 'UPDATE' and new.subject = old.subject and new.lesson_id = old.lesson_id then
        return new;
      end if;
      raise exception 'الدرس لا يتبع المادة المختارة';
    end if;
  elsif new.unit_id is not null and not exists (
    select 1 from public.units u
    join public.subjects s on s.id = u.subject_id
    where u.id = new.unit_id and s.name = new.subject
  ) then
    -- نقل السؤال إلى مادة أخرى، أو حذف وحدته، يفك ارتباطه بالوحدة القديمة.
    if tg_op = 'UPDATE' and new.unit_id is not distinct from old.unit_id then
      new.unit_id := null;
    else
      raise exception 'الوحدة لا تتبع المادة المختارة';
    end if;
  end if;
  return new;
end;
$$;
drop trigger check_question_lesson on public.questions;
create trigger check_question_lesson before insert or update of subject, lesson_id, unit_id on public.questions
  for each row execute function public.check_question_lesson();
