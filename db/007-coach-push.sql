-- Kunaba · нэмэлт 007: багшид мэдэгдэл (гишүүн чат бичих, чөлөө хүсэх/цуцлах үед)
-- Нэмэлт өөрчлөлт. Одоо байгаа гишүүд, хуваарь, чат, төлбөрийн мэдээллийг хөндөхгүй.

-- 1) Багшийн утасны мэдэгдлийн хаяг хадгалах: member_id хоосон мөр = багшийн утас.
alter table public.push_subs alter column member_id drop not null;
drop policy if exists push_subs_own on public.push_subs;
create policy push_subs_own on public.push_subs for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()) and (
    member_id = (select public.my_member_id())
    or (member_id is null and exists (select 1 from public.coaches c where c.user_id = (select auth.uid())))));

-- 2) Илгээгч програм зурвасын эхний хэсгийг уншихад хэрэгтэй хамгийн бага эрх.
grant select on public.messages to service_role;

-- 3) Шинэ зурвас, чөлөөний хүсэлт/цуцлалт орж ирэхэд илгээгчийг дуудна. Алдаа гарсан ч үндсэн үйлдлийг зогсоохгүй.
create or replace function public.notify_coach() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  mid uuid; ev text; d text; cid uuid;
begin
  if tg_table_name = 'messages' then
    if new.from_coach then return new; end if;
    mid := new.member_id; ev := 'chat';
  elsif tg_op = 'DELETE' then
    mid := old.member_id; ev := 'unleave'; d := old.session_day::text;
  else
    mid := new.member_id; ev := 'leave'; d := new.session_day::text;
  end if;
  select m.coach_id into cid from public.members m where m.id = mid;
  -- Гишүүн устсан, эсвэл багш өөрөө хийсэн үйлдэл бол мэдэгдэл хэрэггүй.
  if cid is null or cid = (select auth.uid()) then return coalesce(new, old); end if;
  begin
    perform net.http_post(
      url := 'https://asspafenydsxstzjzamd.supabase.co/functions/v1/reminders',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret', (select cron_secret from public.push_config where id = 1)),
      body := jsonb_build_object('event', ev, 'member_id', mid, 'day', d),
      timeout_milliseconds := 15000);
  exception when others then null;
  end;
  return coalesce(new, old);
end;
$$;
revoke execute on function public.notify_coach() from public, anon, authenticated;

drop trigger if exists messages_notify_coach on public.messages;
create trigger messages_notify_coach after insert on public.messages
  for each row execute function public.notify_coach();
drop trigger if exists leaves_notify_coach on public.leaves;
create trigger leaves_notify_coach after insert or delete on public.leaves
  for each row execute function public.notify_coach();

select 'MIGRATION 007 OK' as result,
  (select count(*) from pg_trigger where tgname in ('messages_notify_coach', 'leaves_notify_coach')) as triggers,
  (select is_nullable from information_schema.columns where table_schema = 'public' and table_name = 'push_subs' and column_name = 'member_id') as member_id_nullable;
