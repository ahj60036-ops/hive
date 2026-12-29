-- الجداول الأولى كانت تعتمد على سياسات الصفوف وحدها. هنا نقفلها أيضًا أمام غير المسجلين،
-- ونعطي الأعضاء ما يستخدمه التطبيق فقط، مثل بقية الجداول.
revoke all on public.profiles, public.questions, public.exams, public.weekly_scores, public.review_questions from anon, authenticated;
grant select, insert, update, delete on public.questions to authenticated;
grant select, insert, delete on public.exams to authenticated;
grant select on public.profiles, public.weekly_scores to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select, delete on public.review_questions to authenticated;

-- دوال تعمل تلقائيًا داخل القاعدة، ولا يحتاج أحد إلى استدعائها.
revoke execute on function public.create_profile_for_new_user(), public.rls_auto_enable() from public, anon, authenticated;

-- أي جدول أو دالة تُضاف لاحقًا تبدأ مقفلة أمام غير المسجلين.
alter default privileges in schema public revoke all on tables from anon;
alter default privileges in schema public revoke all on sequences from anon;
alter default privileges in schema public revoke execute on functions from anon;
