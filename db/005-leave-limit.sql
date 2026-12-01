-- Kunaba · нэмэлт 005: чөлөөний дээд хязгаар багцаас хамаарна
-- 12 хичээлийн багц: сард дээд тал нь 2 чөлөө. 20 хичээлийн багц: дээд тал нь 3.
-- Тухайн сард багц бүртгэгдээгүй бол 2 гэж үзнэ. Өмнө авсан чөлөөнүүд хөндөгдөхгүй.
create or replace function public.leaves_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare pk int; lim int;
begin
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
