-- Kunaba · нэмэлт 008: багш багцын хичээлийн тоо, үнэ, чөлөөний тоог өөрөө тохируулна
-- Нэмэлт өөрчлөлт. Одоо байгаа гишүүд, багц, төлбөрийн бүртгэл хэвээр үлдэнэ.

-- 1) Багцын жагсаалт хадгалах багана. Анхны утга нь одоогийн хоёр багц.
alter table public.coach_library add column if not exists packs jsonb not null
  default '[{"n":12,"price":1500000,"leaves":2},{"n":20,"price":2500000,"leaves":3}]'::jsonb;
alter table public.coach_library drop constraint if exists coach_library_packs_array;
alter table public.coach_library add constraint coach_library_packs_array check (jsonb_typeof(packs) = 'array');

-- 2) "Зөвхөн 12 эсвэл 20" гэсэн хязгаарыг 1-60 болгож сулруулна.
alter table public.member_months drop constraint if exists member_months_pack_check;
alter table public.member_months add constraint member_months_pack_check check (pack between 1 and 60);

-- 3) Сар бүрийн бүртгэлд тухайн үеийн үнийг хадгална. Одоо байгаа мөрүүдэд одоогийн үнийг бичнэ.
alter table public.member_months add column if not exists price int;
alter table public.member_months drop constraint if exists member_months_price_check;
alter table public.member_months add constraint member_months_price_check check (price is null or (price >= 0 and price <= 100000000));
update public.member_months set price = case when pack = 20 then 2500000 else 1500000 end where price is null;

-- 4) Гишүүн өөрөө хүсэх чөлөөний сарын хязгаарыг багшийн тохируулсан багцаас авна.
--    Тохирох багц олдохгүй бол хуучин дүрэм: 20 ба түүнээс дээш -> 3, бусад -> 2.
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
  begin
    select (e ->> 'leaves')::numeric::int into lim
      from public.members m
      join public.coach_library l on l.coach_id = m.coach_id
      cross join lateral jsonb_array_elements(l.packs) e
     where m.id = new.member_id and pk is not null
       and jsonb_typeof(e -> 'n') = 'number' and jsonb_typeof(e -> 'leaves') = 'number'
       and (e ->> 'n')::numeric = pk
     limit 1;
  exception when others then lim := null;
  end;
  if lim is null or lim < 0 or lim > 10 then
    lim := case when coalesce(pk, 12) >= 20 then 3 else 2 end;
  end if;
  if (select count(*) from public.leaves l
       where l.member_id = new.member_id
         and date_trunc('month', l.session_day) = date_trunc('month', new.session_day)) >= lim then
    raise exception 'leave_limit_reached';
  end if;
  return new;
end;
$$;

select 'MIGRATION 008 OK' as result,
  (select count(*) from public.coach_library where jsonb_array_length(packs) = 2) as libraries_with_default_packs,
  (select count(*) from public.member_months where price is null) as months_without_price,
  (select count(*) from public.member_months) as months;
