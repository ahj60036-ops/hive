-- غرف Hive: المشرف ينشئ الغرفة ويحدد أعضاءها، وكل عضو يختار ما يشاركه. المشاركة إشارة إلى الأصل وليست نسخة.
create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 60),
  created_by uuid default auth.uid() references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create table public.room_members (
  room_id uuid not null references public.rooms (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (room_id, user_id)
);
create index room_members_user_id_idx on public.room_members (user_id);
create table public.room_shares (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null,
  owner_id uuid not null default auth.uid(),
  note_id uuid references public.notes (id) on delete cascade,
  file_id uuid references public.files (id) on delete cascade,
  subject_id uuid references public.subjects (id) on delete cascade,
  term smallint check (term in (1, 2)),
  created_at timestamptz not null default now(),
  -- خروج العضو من الغرفة يلغي مشاركاته فيها.
  foreign key (room_id, owner_id) references public.room_members (room_id, user_id) on delete cascade,
  check (num_nonnulls(note_id, file_id, subject_id) = 1 and (subject_id is null) = (term is null))
);
create unique index room_shares_note_key on public.room_shares (room_id, note_id) where note_id is not null;
create unique index room_shares_file_key on public.room_shares (room_id, file_id) where file_id is not null;
create unique index room_shares_deck_key on public.room_shares (room_id, owner_id, subject_id, term) where subject_id is not null;
create index room_shares_room_owner_idx on public.room_shares (room_id, owner_id);
create index room_shares_note_id_idx on public.room_shares (note_id);
create index room_shares_file_id_idx on public.room_shares (file_id);
create index room_shares_subject_id_idx on public.room_shares (subject_id);

-- دوال داخلية في مخطط غير متاح عبر الواجهة.
create function private.in_room(p_room uuid)
returns boolean language sql stable security definer set search_path to ''
as $$ select exists (select 1 from public.room_members m where m.room_id = p_room and m.user_id = auth.uid()); $$;

create function private.can_read_room_file(p_path text)
returns boolean language sql stable security definer set search_path to ''
as $$
  select exists (
    select 1 from public.room_shares s join public.files f on f.id = s.file_id and f.user_id = s.owner_id
    where p_path = f.user_id::text || '/' || f.id::text and private.in_room(s.room_id)
  );
$$;

-- محتوى الغرفة بدون نصوص: لا يخرج من بيانات البطاقات إلا عددها.
create function private.room_feed(p_room uuid)
returns jsonb language sql stable security definer set search_path to ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'kind', x.kind, 'owner_id', x.owner_id, 'owner', x.owner, 'title', x.title,
    'subject_id', x.subject_id, 'term', x.term, 'cards', x.cards, 'mime', x.mime, 'size', x.size, 'created_at', x.created_at) order by x.created_at desc), '[]'::jsonb)
  from (
    select s.id, s.owner_id, p.display_name as owner, s.created_at, s.term, f.mime, f.size,
      case when s.note_id is not null then 'note' when s.file_id is not null then 'file' else 'deck' end as kind,
      coalesce(n.title, f.name) as title, coalesce(n.subject_id, f.subject_id, s.subject_id) as subject_id,
      case when s.subject_id is not null then (select count(*) from public.flashcards c where c.user_id = s.owner_id and c.subject_id = s.subject_id and c.term = s.term) end as cards
    from public.room_shares s
    left join public.profiles p on p.id = s.owner_id
    left join public.notes n on n.id = s.note_id and n.user_id = s.owner_id
    left join public.files f on f.id = s.file_id and f.user_id = s.owner_id
    where s.room_id = p_room and private.in_room(p_room)
  ) x
  where x.cards is null or x.cards > 0;
$$;

-- محتوى مشاركة واحدة. من البطاقة وجهها وظهرها فقط، بدون حفظ صاحبها ومواعيد مراجعته.
create function private.room_item(p_share uuid)
returns jsonb language sql stable security definer set search_path to ''
as $$
  select jsonb_build_object(
    'body', (select n.body from public.notes n where n.id = s.note_id and n.user_id = s.owner_id),
    'path', case when s.file_id is not null then s.owner_id::text || '/' || s.file_id::text end,
    'cards', case when s.subject_id is not null then (select coalesce(jsonb_agg(jsonb_build_object('front', c.front, 'back', c.back) order by c.created_at), '[]'::jsonb)
      from public.flashcards c where c.user_id = s.owner_id and c.subject_id = s.subject_id and c.term = s.term) end)
  from public.room_shares s where s.id = p_share and private.in_room(s.room_id);
$$;
revoke execute on function private.in_room(uuid), private.can_read_room_file(text), private.room_feed(uuid), private.room_item(uuid) from public, anon;
grant execute on function private.in_room(uuid), private.can_read_room_file(text), private.room_feed(uuid), private.room_item(uuid) to authenticated;

create function public.room_feed(p_room uuid) returns jsonb language sql stable set search_path to '' as $$ select private.room_feed(p_room); $$;
create function public.room_item(p_share uuid) returns jsonb language sql stable set search_path to '' as $$ select private.room_item(p_share); $$;
revoke execute on function public.room_feed(uuid), public.room_item(uuid) from public, anon;
grant execute on function public.room_feed(uuid), public.room_item(uuid) to authenticated;

alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.room_shares enable row level security;
revoke all on public.rooms, public.room_members, public.room_shares from anon, authenticated;
grant select, insert, delete on public.rooms, public.room_members, public.room_shares to authenticated;
grant update (name) on public.rooms to authenticated;
grant all on public.rooms, public.room_members, public.room_shares to service_role;

create policy "Members and admins can read rooms" on public.rooms for select to authenticated using (private.in_room(id) or (select public.is_admin()));
create policy "Admins can add rooms" on public.rooms for insert to authenticated with check ((select public.is_admin()));
create policy "Admins can rename rooms" on public.rooms for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins can delete rooms" on public.rooms for delete to authenticated using ((select public.is_admin()));

create policy "Members and admins can read room members" on public.room_members for select to authenticated using (private.in_room(room_id) or (select public.is_admin()));
create policy "Admins can add room members" on public.room_members for insert to authenticated with check ((select public.is_admin()));
create policy "Admins remove members and members can leave" on public.room_members for delete to authenticated using ((select public.is_admin()) or user_id = (select auth.uid()));

create policy "Room members can read shares" on public.room_shares for select to authenticated using (private.in_room(room_id));
create policy "Members share only what they own" on public.room_shares for insert to authenticated with check (
  owner_id = (select auth.uid()) and private.in_room(room_id)
  and (note_id is null or exists (select 1 from public.notes n where n.id = note_id and n.user_id = (select auth.uid())))
  and (file_id is null or exists (select 1 from public.files f where f.id = file_id and f.user_id = (select auth.uid()) and f.ready))
  and (subject_id is null or exists (select 1 from public.flashcards c where c.user_id = (select auth.uid()) and c.subject_id = room_shares.subject_id and c.term = room_shares.term))
);
create policy "Owners can stop sharing" on public.room_shares for delete to authenticated using (owner_id = (select auth.uid()));

create policy "Room members read shared files" on storage.objects for select to authenticated
  using (bucket_id = 'files' and private.can_read_room_file(name));
