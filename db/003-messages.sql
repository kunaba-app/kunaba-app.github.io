-- Kunaba · нэмэлт 003: багш, гишүүн хоёрын чат
-- Нэмэлт өөрчлөлт: шинэ хүснэгт, шинэ функц. Одоо байгаа хүснэгт, мэдээллийг хөндөхгүй.
-- Зурвасыг зөвхөн тухайн гишүүн ба түүний багш уншина.

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  member_id uuid not null references public.members(id) on delete cascade,
  from_coach boolean not null,
  body text not null check (char_length(body) between 1 and 1000),
  read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists messages_member_idx on public.messages (member_id, created_at desc);

alter table public.messages enable row level security;
revoke all on public.messages from anon, public;
grant select, insert on public.messages to authenticated;

drop policy if exists messages_coach_read on public.messages;
drop policy if exists messages_coach_send on public.messages;
drop policy if exists messages_self_read on public.messages;
drop policy if exists messages_self_send on public.messages;
create policy messages_coach_read on public.messages for select to authenticated
  using (public.coaches_member(member_id));
create policy messages_coach_send on public.messages for insert to authenticated
  with check (public.coaches_member(member_id) and from_coach and not read);
create policy messages_self_read on public.messages for select to authenticated
  using (member_id = (select public.my_member_id()));
create policy messages_self_send on public.messages for insert to authenticated
  with check (member_id = (select public.my_member_id()) and not from_coach and not read);

-- Хүлээн авагч л "уншсан" болгоно: гишүүн багшийн зурвасыг, багш гишүүний зурвасыг.
create or replace function public.mark_read(mid uuid) returns void
language sql security definer set search_path = '' as $$
  update public.messages set read = true
   where member_id = mid and not read
     and ((from_coach and mid = (select m.id from public.members m where m.user_id = (select auth.uid()) limit 1))
       or (not from_coach and exists (select 1 from public.members m where m.id = mid and m.coach_id = (select auth.uid()))));
$$;
revoke execute on function public.mark_read(uuid) from public, anon;
grant execute on function public.mark_read(uuid) to authenticated;
