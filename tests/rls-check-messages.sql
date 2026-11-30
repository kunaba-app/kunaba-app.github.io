-- Чатын хандах эрхийн шалгалт. Юу ч хадгалахгүй: төгсгөлд нь алдаа үүсгэж бүгдийг буцаана.
do $$
declare c1 uuid := gen_random_uuid(); c2 uuid := gen_random_uuid(); u1 uuid := gen_random_uuid(); u2 uuid := gen_random_uuid();
  m1 uuid; m2 uuid; r text := ''; n int;
begin
  insert into auth.users (id, instance_id, aud, role, email) values
    (c1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'msg-c1@test.invalid'),
    (c2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'msg-c2@test.invalid'),
    (u1, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'msg-u1@test.invalid'),
    (u2, '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'msg-u2@test.invalid');
  insert into public.coaches (user_id, email) values (c1, 'msg-c1@test.invalid'), (c2, 'msg-c2@test.invalid');
  insert into public.members (coach_id, user_id, name, email, invite_code) values (c1, u1, 'A', 'msg-u1@test.invalid', 'K11111') returning id into m1;
  insert into public.members (coach_id, user_id, name, email, invite_code) values (c2, u2, 'B', 'msg-u2@test.invalid', 'K22222') returning id into m2;
  execute 'set local role authenticated';

  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'role', 'authenticated')::text, true);
  insert into public.messages (member_id, from_coach, body) values (m1, false, 'hello coach');
  r := r || ' | M1 member sends a message: OK';
  begin insert into public.messages (member_id, from_coach, body) values (m1, true, 'fake coach');
    r := r || ' | M2 member cannot pose as coach: FAIL'; exception when others then r := r || ' | M2 member cannot pose as coach: OK'; end;
  begin insert into public.messages (member_id, from_coach, body) values (m2, false, 'into other chat');
    r := r || ' | M3 member cannot write into another chat: FAIL'; exception when others then r := r || ' | M3 member cannot write into another chat: OK'; end;
  begin insert into public.messages (member_id, from_coach, body) values (m1, false, '');
    r := r || ' | M4 empty message refused: FAIL'; exception when others then r := r || ' | M4 empty message refused: OK'; end;
  begin update public.messages set body = 'edited' where member_id = m1;
    r := r || ' | M5 messages cannot be edited: FAIL'; exception when others then r := r || ' | M5 messages cannot be edited: OK'; end;
  begin delete from public.messages where member_id = m1;
    r := r || ' | M6 messages cannot be deleted: FAIL'; exception when others then r := r || ' | M6 messages cannot be deleted: OK'; end;

  perform set_config('request.jwt.claims', json_build_object('sub', c1, 'role', 'authenticated')::text, true);
  insert into public.messages (member_id, from_coach, body) values (m1, true, 'hello member');
  select count(*) into n from public.messages;
  r := r || ' | M7 coach replies and sees the chat (' || n || '): ' || case when n = 2 then 'OK' else 'FAIL' end;
  begin insert into public.messages (member_id, from_coach, body) values (m2, true, 'other coach member');
    r := r || ' | M8 coach cannot write to another coach member: FAIL'; exception when others then r := r || ' | M8 coach cannot write to another coach member: OK'; end;
  perform public.mark_read(m1);
  select count(*) into n from public.messages where read;
  r := r || ' | M9 coach marks only the member message read (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;

  perform set_config('request.jwt.claims', json_build_object('sub', u2, 'role', 'authenticated')::text, true);
  select count(*) into n from public.messages;
  r := r || ' | M10 another member sees nothing (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;
  perform public.mark_read(m1);
  perform set_config('request.jwt.claims', json_build_object('sub', c2, 'role', 'authenticated')::text, true);
  select count(*) into n from public.messages;
  r := r || ' | M11 another coach sees nothing (' || n || '): ' || case when n = 0 then 'OK' else 'FAIL' end;
  perform public.mark_read(m1);
  perform set_config('request.jwt.claims', json_build_object('sub', u1, 'role', 'authenticated')::text, true);
  select count(*) into n from public.messages where read;
  r := r || ' | M12 outsiders cannot mark messages read (' || n || '): ' || case when n = 1 then 'OK' else 'FAIL' end;
  perform public.mark_read(m1);
  select count(*) into n from public.messages where read;
  r := r || ' | M13 member marks the coach message read (' || n || '): ' || case when n = 2 then 'OK' else 'FAIL' end;

  perform set_config('request.jwt.claims', '{"role":"anon"}', true);
  execute 'set local role anon';
  begin select count(*) into n from public.messages;
    r := r || ' | M14 anonymous cannot read messages: FAIL'; exception when others then r := r || ' | M14 anonymous cannot read messages: OK'; end;
  execute 'reset role';
  raise exception 'MSG RESULT:%', r;
end $$;
