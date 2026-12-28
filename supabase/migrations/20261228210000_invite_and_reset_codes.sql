-- رموز الدعوة والاستعادة + صلاحية المشرف.
-- إضافة فقط: لا يحذف هذا الملف ولا يعدّل أي جدول أو بيانات موجودة.
begin;

-- المشرفون. لا يستطيع أحد إضافة نفسه من التطبيق، فلا توجد أي سياسة كتابة أو قراءة.
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;
revoke all on public.admins from anon, authenticated;

-- صاحب الحساب الوحيد الحالي هو المشرف. يتوقف التنفيذ كله إذا تغيّر عدد الحسابات قبل التطبيق.
do $$
begin
  if (select count(*) from auth.users) <> 1 then
    raise exception 'المتوقع حساب واحد فقط. حدّد المشرف يدويًا قبل المتابعة.';
  end if;
  insert into public.admins (user_id) select id from auth.users;
end;
$$;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path to ''
as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- يُحفظ الرمز مشفّرًا (hash) فقط، فلا يمكن معرفته من قاعدة البيانات بعد إنشائه.
create table public.access_codes (
  id uuid primary key default gen_random_uuid(),
  code_hash text not null unique,
  kind text not null check (kind in ('invite', 'reset')),
  label text not null default '' check (char_length(label) <= 60),
  target_user uuid references auth.users (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  used_at timestamptz,
  check ((kind = 'reset') = (target_user is not null))
);
create index access_codes_target_user_idx on public.access_codes (target_user);
create index access_codes_created_by_idx on public.access_codes (created_by);
alter table public.access_codes enable row level security;
revoke all on public.access_codes from anon, authenticated;
grant select (id, kind, label, target_user, created_at, expires_at, used_at) on public.access_codes to authenticated;
grant delete on public.access_codes to authenticated;
create policy "Admins can read codes" on public.access_codes
  for select to authenticated using ((select public.is_admin()));
create policy "Admins can cancel unused codes" on public.access_codes
  for delete to authenticated using ((select public.is_admin()) and used_at is null);

create function public.hash_access_code(p_code text)
returns text
language sql
immutable
set search_path to ''
as $$
  select encode(sha256(convert_to(upper(regexp_replace(coalesce(p_code, ''), '[^0-9A-Za-z]', '', 'g')), 'UTF8')), 'hex')
$$;
revoke execute on function public.hash_access_code(text) from public, anon, authenticated;

-- ينشئ رمزًا ويعيده مرة واحدة: الدعوة ٧ أيام، والاستعادة ٢٤ ساعة.
create function public.create_access_code(p_kind text, p_label text default '', p_target uuid default null)
returns text
language plpgsql
security definer
set search_path to ''
as $$
declare
  v_code text;
begin
  if not public.is_admin() then
    raise exception 'هذه الصفحة للمشرف فقط';
  end if;
  if p_kind = 'reset' then
    if p_target is null or not exists (select 1 from public.profiles where id = p_target) then
      raise exception 'اختر عضوًا لاستعادة حسابه';
    end if;
    if exists (select 1 from public.admins where user_id = p_target) then
      raise exception 'لا يمكن استعادة حساب مشرف برمز';
    end if;
    delete from public.access_codes where kind = 'reset' and target_user = p_target and used_at is null;
  elsif p_kind = 'invite' then
    p_target := null;
  else
    raise exception 'نوع الرمز غير صالح';
  end if;

  -- أول ١٢ خانة من uuid v4 عشوائية بالكامل (٤٨ بت).
  v_code := upper(left(replace(gen_random_uuid()::text, '-', ''), 12));
  insert into public.access_codes (code_hash, kind, label, target_user, created_by, expires_at)
  values (
    public.hash_access_code(v_code), p_kind, left(trim(coalesce(p_label, '')), 60), p_target, auth.uid(),
    now() + case when p_kind = 'reset' then interval '24 hours' else interval '7 days' end
  );
  return left(v_code, 4) || '-' || substr(v_code, 5, 4) || '-' || right(v_code, 4);
end;
$$;
revoke execute on function public.create_access_code(text, text, uuid) from public, anon;
grant execute on function public.create_access_code(text, text, uuid) to authenticated;

-- الدالتان التاليتان لخدمة redeem-code فقط، ولا يستطيع المتصفح استدعاءهما.
create function public.claim_access_code(p_code text, p_kind text)
returns table (code_id uuid, target_user uuid)
language sql
set search_path to ''
as $$
  update public.access_codes c set used_at = now()
  where c.code_hash = public.hash_access_code(p_code) and c.kind = p_kind
    and c.used_at is null and c.expires_at > now()
  returning c.id, c.target_user
$$;
create function public.release_access_code(p_id uuid)
returns void
language sql
set search_path to ''
as $$ update public.access_codes set used_at = null where id = p_id $$;
revoke execute on function public.claim_access_code(text, text), public.release_access_code(uuid) from public, anon, authenticated;
grant execute on function public.hash_access_code(text), public.claim_access_code(text, text), public.release_access_code(uuid) to service_role;
grant all on public.admins, public.access_codes to service_role;

commit;
