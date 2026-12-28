-- ملخص إجابات العضو في كل مادة لآخر ٩٠ يومًا. تعمل بصلاحيات العضو، فلا تقرأ إلا سجله.
create function public.subject_stats()
returns table (subject text, answered integer, correct integer)
language sql
stable
set search_path to ''
as $$
  select item ->> 'subject',
         count(*)::integer,
         (count(*) filter (where item -> 'answer' = item -> 'correct'))::integer
  from public.quiz_attempts a
  cross join lateral jsonb_array_elements(a.details) as item
  where a.user_id = (select auth.uid())
    and a.created_at >= now() - interval '90 days'
  group by 1
$$;
revoke execute on function public.subject_stats() from public, anon;
grant execute on function public.subject_stats() to authenticated;
