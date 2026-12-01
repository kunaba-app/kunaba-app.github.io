-- Kunaba · нэмэлт 006: багш гишүүний чөлөөг гараар тэмдэглэнэ
-- Багш зөвхөн өөрийн гишүүнд чөлөө бүртгэнэ. Багшийн бүртгэсэн чөлөөнд сарын хязгаар үйлчлэхгүй
-- (хязгаар нь гишүүн өөрөө app-аар хүсэх тоонд хамаарна). Одоо байгаа мэдээллийг хөндөхгүй.
drop policy if exists leaves_coach_insert on public.leaves;
create policy leaves_coach_insert on public.leaves for insert to authenticated
  with check (public.coaches_member(member_id));

create or replace function public.leaves_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare pk int; lim int;
begin
  if public.coaches_member(new.member_id) then
    return new;
  end if;
  select mm.pack into pk from public.member_months mm
   where mm.member_id = new.member_id
     and mm.ym = extract(year from new.session_day)::int * 12 + extract(month from new.session_day)::int - 1;
  lim := case when pk = 20 then 3 else 2 end;
  if (select count(*) from public.leaves l
       where l.member_id = new.member_id
         and date_trunc('month', l.session_day) = date_trunc('month', new.session_day)) >= lim then
    raise exception 'leave_limit_reached';
  end if;
  return new;
end;
$$;
