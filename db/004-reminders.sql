-- Kunaba · нэмэлт 004: автомат сануулга (утасны мэдэгдэл)
-- Нэмэлт өөрчлөлт: шинэ хүснэгтүүд, шинэ функц, цагийн хуваарь. Одоо байгаа мэдээллийг хөндөхгүй.

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Гишүүний утас бүрийн мэдэгдлийн хаяг. Хэрэглэгч зөвхөн өөрийнхийгөө удирдана.
create table if not exists public.push_subs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  member_id uuid not null references public.members(id) on delete cascade,
  endpoint text not null unique check (endpoint like 'https://%' and char_length(endpoint) < 1000),
  p256dh text not null check (char_length(p256dh) < 200),
  auth text not null check (char_length(auth) < 100),
  tz text not null default 'Asia/Ulaanbaatar' check (char_length(tz) < 60),
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, public;
grant select, insert, delete on public.push_subs to authenticated;
drop policy if exists push_subs_own on public.push_subs;
create policy push_subs_own on public.push_subs for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and member_id = (select public.my_member_id()));

-- Илгээсэн сануулгын тэмдэглэл: нэг сануулгыг хоёр удаа илгээхгүй, өдөрт 6-аас хэтрүүлэхгүй.
create table if not exists public.push_log (
  member_id uuid not null references public.members(id) on delete cascade,
  day date not null,
  key text not null,
  created_at timestamptz not null default now(),
  primary key (member_id, day, key)
);
alter table public.push_log enable row level security;
revoke all on public.push_log from anon, public, authenticated;

-- Серверийн тохиргоо: түлхүүрүүдийг сервер өөрөө үүсгэнэ. Хэрэглэгчид уншиж чадахгүй.
create table if not exists public.push_config (
  id int primary key check (id = 1),
  vapid_public text,
  vapid_private text,
  cron_secret text not null default (gen_random_uuid()::text || gen_random_uuid()::text)
);
alter table public.push_config enable row level security;
revoke all on public.push_config from anon, public, authenticated;
insert into public.push_config (id) values (1) on conflict (id) do nothing;

-- App-д хэрэгтэй нийтийн түлхүүр (нууц биш).
create or replace function public.push_public_key() returns text
language sql stable security definer set search_path = '' as $$
  select vapid_public from public.push_config where id = 1;
$$;
revoke execute on function public.push_public_key() from public, anon;
grant execute on function public.push_public_key() to authenticated;

select 'MIGRATION 004 OK' as result,
  (select count(*) from pg_extension where extname in ('pg_cron', 'pg_net')) as extensions,
  (select count(*) from public.push_config) as config_rows;
