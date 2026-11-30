-- Kunaba · нэмэлт 002: уралдааны самбар
-- Нэмэлт өөрчлөлт: одоо байгаа хүснэгт, мэдээллийг хөндөхгүй.
-- 1) Багш уралдаан зарласан эсэхийг хадгалах багана.
-- 2) leaderboard(): уралдаан зарлагдсан үед л, нэг багшийн идэвхтэй гишүүдийн
--    ЗӨВХӨН нэрийн эхний үсэг, биелэлтийн хувь, оноог буцаана.

alter table public.coach_library add column if not exists contest jsonb not null default '{"on":false}'::jsonb;

create or replace function public.leaderboard()
returns table (initial text, pct int, points int, is_me boolean)
language sql stable security definer set search_path = '' as $$
  with me as (
    select coalesce(
      (select m.coach_id from public.members m where m.user_id = (select auth.uid()) limit 1),
      (select c.user_id from public.coaches c where c.user_id = (select auth.uid()))) as coach_id
  ), ok as (
    select me.coach_id from me join public.coach_library l on l.coach_id = me.coach_id
    where l.contest -> 'on' = 'true'::jsonb
  ), mem as (
    select m.id, m.user_id, m.name, coalesce(p.data, '{}'::jsonb) as prog, coalesce(g.data, '{}'::jsonb) as pr
    from public.members m join ok on ok.coach_id = m.coach_id
    left join public.programs p on p.member_id = m.id
    left join public.progress g on g.member_id = m.id
    where m.active and m.user_id is not null
  ), cs as (
    select mem.id, count(s.id) as total,
      count(s.id) filter (where s.created_at >= to_timestamp(
        (case when jsonb_typeof(mem.prog -> 'rev') = 'number' then (mem.prog ->> 'rev')::numeric else 0 end / 1000.0)::double precision)) as since
    from mem left join public.sessions s on s.member_id = mem.id and s.kind = 'coach'
    group by mem.id
  ), t as (
    select mem.id, e.ord, e.task,
      (e.task ->> 'type' = 'w' and e.task -> 'hide' = 'true'::jsonb) as led
    from mem cross join lateral jsonb_array_elements(
      case when jsonb_typeof(mem.prog -> 'tasks') = 'array' then mem.prog -> 'tasks' else '[]'::jsonb end) with ordinality as e(task, ord)
  ), t2 as (
    select t.*, row_number() over (partition by t.id, t.led order by t.ord) as led_no from t
  ), d as (
    select t2.id, count(*) as total,
      count(*) filter (where case when t2.led then t2.led_no <= cs.since
        else (mem.pr -> 'rev') is not distinct from (mem.prog -> 'rev')
             and mem.pr -> 'tasks' -> (t2.task ->> 'id') -> 'done' = 'true'::jsonb end) as done
    from t2 join mem on mem.id = t2.id join cs on cs.id = t2.id
    group by t2.id
  )
  select upper(left(btrim(coalesce(nullif(mem.pr -> 'profile' ->> 'name', ''), mem.name)), 1)) || '.',
         case when coalesce(d.total, 0) = 0 then 0 else round(d.done * 100.0 / d.total)::int end,
         least(greatest(case when jsonb_typeof(mem.pr -> 'points') = 'number' then (mem.pr ->> 'points')::numeric else 0 end, 0) + 50 * cs.total, 100000000)::int,
         mem.user_id = (select auth.uid())
  from mem join cs on cs.id = mem.id left join d on d.id = mem.id
  order by 2 desc, 3 desc;
$$;

revoke execute on function public.leaderboard() from public, anon;
grant execute on function public.leaderboard() to authenticated;
