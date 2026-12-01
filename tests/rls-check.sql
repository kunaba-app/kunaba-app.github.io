-- Хандах эрхийн (RLS) шалгалт. Юу ч хадгалахгүй: төгсгөлд нь алдаа үүсгэж бүх өөрчлөлтийг буцаана.
-- Үр дүн нь "RLS RESULT: ..." гэсэн алдааны мөрөнд гарна. Бүх мөр OK байх ёстой.
do $$
declare
  c1 uuid := gen_random_uuid(); c2 uuid := gen_random_uuid(); u1 uuid := gen_random_uuid(); u2 uuid := gen_random_uuid();
  m1 uuid; m2 uuid; r text := ''; n int; x uuid; d date := date_trunc('month', now())::date + 40;
begin
  insert into auth.users (id, instance_id, aud, role, email) values
    (c1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rls-c1@test.invalid'),
    (c2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rls-c2@test.invalid'),
    (u1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rls-u1@test.invalid'),
    (u2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'rls-u2@test.invalid');
  insert into public.coaches (user_id, email) values (c1, 'rls-c1@test.invalid'), (c2, 'rls-c2@test.invalid');

  -- coach 1 creates a member through RLS
  perform set_config('request.jwt.claims', json_build_object('sub', c1, 'email', 'rls-c1@test.invalid', 'role', 'authenticated')::text, true);
  execute 'set local role authenticated';
  insert into public.members (coach_id, name, email, invite_code) values (c1, 'A', 'rls-u1@test.invalid', 'K11111') returning id into m1;
  insert into public.member_months (member_id, ym, pack, paid) values (m1, 24323, 12, false);
  insert into public.programs (member_id, data) values (m1, '{"rev":1}');
  r := r || ' | 01 coach creates member, month, program: OK';
  begin
    insert into public.members (coach_id, name, email, invite_code) values (c2, 'X', 'x@test.invalid', 'K99999');
    r := r || ' | 02 coach cannot create a member for another coach: FAIL';
  exception when others then r := r || ' | 02 coach cannot create a member for another coach: OK'; end;

  -- coach 2 creates their own member
  perform set_config('request.jwt.claims', json_build_object('sub', c2, 'email', 'rls-c2@test.invalid', 'role', 'authenticated')::text, true);
  insert into public.members (coach_id, name, email, invite_code) values (c2, 'B', 'rls-u2@test.invalid', 'K22222') returning id into m2;
  insert into public.programs (member_id, data) values (m2, '{"rev":1}');
  select count(*) into n from public.members;
  r := r || ' | 03 coach 2 sees only own members (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;
  update public.programs set data = '{"hacked":true}' where member_id = m1; get diagnostics n = row_count;
  r := r || ' | 04 coach 2 cannot edit coach 1 program: ' || case when n = 0 then 'OK' else 'FAIL' end;

  -- member 1 signs up and claims
  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'email', 'rls-u1@test.invalid', 'role', 'authenticated')::text, true);
  select count(*) into n from public.members;
  r := r || ' | 05 unclaimed user sees no members (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;
  x := public.claim_member('K22222');
  r := r || ' | 06 wrong invite code rejected: ' || case when x is null then 'OK' else 'FAIL' end;
  x := public.claim_member(' k11111 ');
  r := r || ' | 07 right code + email links the member: ' || case when x = m1 then 'OK' else 'FAIL' end;
  select count(*) into n from public.members;
  r := r || ' | 08 member sees only own row (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;
  select count(*) into n from public.programs;
  r := r || ' | 09 member reads only own program (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;
  update public.programs set data = '{"hacked":true}' where member_id = m1; get diagnostics n = row_count;
  r := r || ' | 10 member cannot edit program: ' || case when n = 0 then 'OK' else 'FAIL' end;
  update public.member_months set paid = true where member_id = m1; get diagnostics n = row_count;
  r := r || ' | 11 member cannot mark month paid: ' || case when n = 0 then 'OK' else 'FAIL' end;
  insert into public.progress (member_id, data) values (m1, '{"points":10}')
    on conflict (member_id) do update set data = excluded.data;
  insert into public.progress (member_id, data) values (m1, '{"points":20}')
    on conflict (member_id) do update set data = excluded.data;
  r := r || ' | 12 member saves own progress twice (upsert): OK';
  begin
    insert into public.progress (member_id, data) values (m2, '{"points":999}');
    r := r || ' | 13 member cannot write another member progress: FAIL';
  exception when others then r := r || ' | 13 member cannot write another member progress: OK'; end;
  insert into public.sessions (member_id, kind, items) values (m1, 'solo', '[]');
  r := r || ' | 14 member adds solo workout: OK';
  begin
    insert into public.sessions (member_id, kind, items) values (m1, 'coach', '[]');
    r := r || ' | 15 member cannot fake a coach session: FAIL';
  exception when others then r := r || ' | 15 member cannot fake a coach session: OK'; end;
  -- no package registered for that month: the limit is 2
  insert into public.leaves (member_id, session_day) values (m1, d), (m1, d + 1);
  begin
    insert into public.leaves (member_id, session_day) values (m1, d + 2);
    r := r || ' | 16 third leave in a month blocked (12-session rule): FAIL';
  exception when others then r := r || ' | 16 third leave in a month blocked (12-session rule): OK'; end;
  delete from public.leaves where member_id = m1 and session_day = d; get diagnostics n = row_count;
  r := r || ' | 17 member cancels own leave: ' || case when n = 1 then 'OK' else 'FAIL' end;
  update public.members set name = 'hack', active = false where id = m1; get diagnostics n = row_count;
  r := r || ' | 18 member cannot edit own member row: ' || case when n = 0 then 'OK' else 'FAIL' end;

  -- member 2 (not yet claimed, different coach) must not see member 1 data
  perform set_config('request.jwt.claims', json_build_object('sub', u2, 'email', 'rls-u2@test.invalid', 'role', 'authenticated')::text, true);
  x := public.claim_member('K11111');
  r := r || ' | 19 cannot claim an already linked member: ' || case when x is null then 'OK' else 'FAIL' end;
  x := public.claim_member('K22222');
  select (select count(*) from public.progress) + (select count(*) from public.sessions) + (select count(*) from public.leaves) into n;
  r := r || ' | 20 member 2 sees nothing of member 1 (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;

  -- coach 2 must not see member 1 data; coach 1 must
  perform set_config('request.jwt.claims', json_build_object('sub', c2, 'email', 'rls-c2@test.invalid', 'role', 'authenticated')::text, true);
  select (select count(*) from public.progress) + (select count(*) from public.sessions) + (select count(*) from public.leaves) into n;
  r := r || ' | 21 coach 2 sees nothing of member 1 (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;
  perform set_config('request.jwt.claims', json_build_object('sub', c1, 'email', 'rls-c1@test.invalid', 'role', 'authenticated')::text, true);
  select (select count(*) from public.progress) + (select count(*) from public.sessions) + (select count(*) from public.leaves) into n;
  r := r || ' | 22 coach 1 sees member 1 progress, session, leaves (' || n || '): ' || case when n = 3 then 'OK' else 'FAIL' end;
  insert into public.sessions (member_id, kind, items) values (m1, 'coach', '[]');
  update public.member_months set paid = true where member_id = m1; get diagnostics n = row_count;
  r := r || ' | 23 coach 1 logs session and marks paid: ' || case when n = 1 then 'OK' else 'FAIL' end;
  insert into public.coach_library (coach_id, custom, rename) values (c1, '[]', '{}')
    on conflict (coach_id) do update set custom = excluded.custom;
  r := r || ' | 24 coach saves library: OK';

  -- leaderboard: only while the coach has announced a contest, only own coach, only initial/percent/points
  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'email', 'rls-u1@test.invalid', 'role', 'authenticated')::text, true);
  select count(*) into n from public.leaderboard();
  r := r || ' | 26 leaderboard empty while no contest (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;
  update public.coach_library set contest = '{"on":true}' where coach_id = c1; get diagnostics n = row_count;
  r := r || ' | 27 member cannot announce a contest: ' || case when n = 0 then 'OK' else 'FAIL' end;
  perform set_config('request.jwt.claims', json_build_object('sub', c1, 'email', 'rls-c1@test.invalid', 'role', 'authenticated')::text, true);
  update public.coach_library set contest = '{"on":true}' where coach_id = c1;
  update public.programs set data = jsonb_build_object('rev', 1, 'tasks', jsonb_build_array(
    jsonb_build_object('id', 'a', 'type', 'c', 'min', 30), jsonb_build_object('id', 'b', 'type', 'w', 'hide', true, 'ex', '[]'::jsonb))) where member_id = m1;
  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'email', 'rls-u1@test.invalid', 'role', 'authenticated')::text, true);
  update public.progress set data = '{"rev":1,"points":"oops","tasks":{"a":{"done":true}},"profile":{"name":"temuulen"}}' where member_id = m1;
  select count(*) into n from public.leaderboard();
  r := r || ' | 28 leaderboard shows own coach members only (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;
  select count(*) into n from public.leaderboard() l where l.initial = 'T.' and l.pct = 100 and l.points = 50 and l.is_me;
  r := r || ' | 29 leaderboard row = initial, 100%, 50 pts, bad points ignored: ' || case when n = 1 then 'OK' else 'FAIL' end;
  perform set_config('request.jwt.claims', json_build_object('sub', u2, 'email', 'rls-u2@test.invalid', 'role', 'authenticated')::text, true);
  select count(*) into n from public.leaderboard();
  r := r || ' | 30 other coach member gets nothing from this contest (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;

  -- not logged in
  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
  begin
    select count(*) into n from public.members;
    r := r || ' | 25 anonymous cannot read members: FAIL (' || n || ')';
  exception when others then r := r || ' | 25 anonymous cannot read members: OK'; end;
  begin
    select count(*) into n from public.leaderboard();
    r := r || ' | 31 anonymous cannot call leaderboard: FAIL';
  exception when others then r := r || ' | 31 anonymous cannot call leaderboard: OK'; end;
  execute 'reset role';
  raise exception 'RLS RESULT:%', r;
end $$;
