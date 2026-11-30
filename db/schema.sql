-- Kunaba · өгөгдлийн сангийн бүтэц v1
-- Зарчим: багш өөрийн гишүүдийн бүх мэдээллийг харна, гишүүн зөвхөн өөрийнхөө мэдээллийг харна.

create table public.coaches (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text,
  created_at timestamptz not null default now()
);

create table public.members (
  id uuid primary key default gen_random_uuid(),
  coach_id uuid not null references public.coaches(user_id) on delete cascade,
  user_id uuid unique references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  invite_code text not null,
  joined_at timestamptz,
  attended int not null default 0 check (attended >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (coach_id, email)
);

create table public.member_months (
  member_id uuid not null references public.members(id) on delete cascade,
  ym int not null,
  pack int not null check (pack in (12, 20)),
  paid boolean not null default false,
  primary key (member_id, ym)
);

create table public.programs (
  member_id uuid primary key references public.members(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.progress (
  member_id uuid primary key references public.members(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  kind text not null check (kind in ('coach', 'solo')),
  items jsonb not null,
  note text,
  created_at timestamptz not null default now()
);
create index sessions_member_idx on public.sessions (member_id, created_at desc);

create table public.leaves (
  member_id uuid not null references public.members(id) on delete cascade,
  session_day date not null,
  created_at timestamptz not null default now(),
  primary key (member_id, session_day)
);

create table public.coach_library (
  coach_id uuid primary key references public.coaches(user_id) on delete cascade,
  custom jsonb not null default '[]'::jsonb,
  rename jsonb not null default '{}'::jsonb
);

-- Туслах функцууд
create function public.coaches_member(mid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.members m where m.id = mid and m.coach_id = (select auth.uid()));
$$;

create function public.my_member_id() returns uuid
language sql stable security definer set search_path = '' as $$
  select m.id from public.members m where m.user_id = (select auth.uid()) limit 1;
$$;

create function public.my_coach_id() returns uuid
language sql stable security definer set search_path = '' as $$
  select m.coach_id from public.members m where m.user_id = (select auth.uid()) limit 1;
$$;

-- Гишүүн урилгын кодоороо өөрийн бүртгэлийг холбоно: имэйл ба код хоёулаа таарах ёстой.
create function public.claim_member(code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare mid uuid;
begin
  update public.members
     set user_id = (select auth.uid()), joined_at = now()
   where user_id is null
     and lower(email) = lower((select auth.jwt()) ->> 'email')
     and invite_code = upper(trim(code))
  returning id into mid;
  return mid;
end;
$$;

-- Сард дээд тал нь 3 чөлөө
create function public.leaves_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.leaves l
       where l.member_id = new.member_id
         and date_trunc('month', l.session_day) = date_trunc('month', new.session_day)) >= 3 then
    raise exception 'leave_limit_reached';
  end if;
  return new;
end;
$$;
create trigger leaves_limit_trg before insert on public.leaves
for each row execute function public.leaves_limit();

-- Хандах эрх: нэвтрээгүй хүнд юу ч нээлттэй биш
alter table public.coaches enable row level security;
alter table public.members enable row level security;
alter table public.member_months enable row level security;
alter table public.programs enable row level security;
alter table public.progress enable row level security;
alter table public.sessions enable row level security;
alter table public.leaves enable row level security;
alter table public.coach_library enable row level security;

revoke all on all tables in schema public from anon;
revoke execute on all functions in schema public from anon, public;
grant select on public.coaches to authenticated;
grant select, insert, update, delete on public.members, public.member_months, public.programs, public.sessions, public.leaves, public.coach_library to authenticated;
grant select, insert, update on public.progress to authenticated;
grant execute on function public.coaches_member(uuid), public.my_member_id(), public.my_coach_id(), public.claim_member(text) to authenticated;

-- coaches: зөвхөн өөрийн мөр
create policy coaches_self on public.coaches for select to authenticated
  using (user_id = (select auth.uid()));

-- members: багш өөрийн гишүүдийг бүрэн удирдана, гишүүн өөрийн мөрийг уншина
create policy members_coach_all on public.members for all to authenticated
  using (coach_id = (select auth.uid()))
  with check (coach_id = (select auth.uid()) and exists (select 1 from public.coaches c where c.user_id = (select auth.uid())));
create policy members_self_read on public.members for select to authenticated
  using (user_id = (select auth.uid()));

-- member_months, programs: багш бичнэ, гишүүн уншина
create policy months_coach_all on public.member_months for all to authenticated
  using (public.coaches_member(member_id)) with check (public.coaches_member(member_id));
create policy months_self_read on public.member_months for select to authenticated
  using (member_id = (select public.my_member_id()));

create policy programs_coach_all on public.programs for all to authenticated
  using (public.coaches_member(member_id)) with check (public.coaches_member(member_id));
create policy programs_self_read on public.programs for select to authenticated
  using (member_id = (select public.my_member_id()));

-- progress: гишүүн бичнэ, багш уншина
create policy progress_self_read on public.progress for select to authenticated
  using (member_id = (select public.my_member_id()));
create policy progress_self_insert on public.progress for insert to authenticated
  with check (member_id = (select public.my_member_id()));
create policy progress_self_update on public.progress for update to authenticated
  using (member_id = (select public.my_member_id())) with check (member_id = (select public.my_member_id()));
create policy progress_coach_read on public.progress for select to authenticated
  using (public.coaches_member(member_id));

-- sessions: багш бүгдийг, гишүүн өөрийнхийг уншиж, бие даасан дасгалаа нэмнэ
create policy sessions_coach_all on public.sessions for all to authenticated
  using (public.coaches_member(member_id)) with check (public.coaches_member(member_id));
create policy sessions_self_read on public.sessions for select to authenticated
  using (member_id = (select public.my_member_id()));
create policy sessions_self_insert on public.sessions for insert to authenticated
  with check (member_id = (select public.my_member_id()) and kind = 'solo');

-- leaves: гишүүн өөрийнхийг удирдана, багш уншиж, устгаж чадна
create policy leaves_self_read on public.leaves for select to authenticated
  using (member_id = (select public.my_member_id()));
create policy leaves_self_insert on public.leaves for insert to authenticated
  with check (member_id = (select public.my_member_id()));
create policy leaves_self_delete on public.leaves for delete to authenticated
  using (member_id = (select public.my_member_id()));
create policy leaves_coach_read on public.leaves for select to authenticated
  using (public.coaches_member(member_id));
create policy leaves_coach_delete on public.leaves for delete to authenticated
  using (public.coaches_member(member_id));

-- coach_library: багш өөрийн санг удирдана, гишүүд багшийнхаа санг уншина
create policy library_coach_all on public.coach_library for all to authenticated
  using (coach_id = (select auth.uid())) with check (coach_id = (select auth.uid()));
create policy library_member_read on public.coach_library for select to authenticated
  using (coach_id = (select public.my_coach_id()));
