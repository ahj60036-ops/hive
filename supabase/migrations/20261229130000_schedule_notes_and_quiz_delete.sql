-- وصف قصير للجلسة، وآخر يوم علّمها العضو منجزة بنفسه. الجلسة أسبوعية، فيكفي تاريخ واحد ويُعاد تلقائيًا كل أسبوع.
alter table public.schedule_slots
  add column note text not null default '' check (char_length(note) <= 80),
  add column done_on date;
grant update (note, done_on) on public.schedule_slots to authenticated;

-- العضو يحذف اختباراته من سجله. النقاط وقائمة الأخطاء محفوظة في جداول أخرى ولا تتأثر.
grant delete on public.quiz_attempts to authenticated;
create policy "Users can delete their own quiz attempts" on public.quiz_attempts for delete to authenticated using (user_id = (select auth.uid()));
