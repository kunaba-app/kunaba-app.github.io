const {JSDOM}=require('jsdom');const fs=require('fs');const assert=require('assert');
const {makeDb,makeClient}=require('./fake.js');
const DUMP=global.DUMP||(()=>{});
const code=fs.readFileSync(__dirname+'/../app.js','utf8');
const db=makeDb();const store={session:null};const ls={};
const COACH={id:'11111111-1111-1111-1111-111111111111',email:'coach@x.mn',password:'coachpass'};
db.users.push(COACH);db.t.coaches.push({user_id:COACH.id,email:COACH.email,name:null});db.t.coach_library.push({coach_id:COACH.id,custom:[],rename:{}});
let win,doc;
async function open(){
 const dom=new JSDOM('<!DOCTYPE html><html><body><div id="app"></div><div id="toast"></div></body></html>',{runScripts:'outside-only',url:'https://kunaba.app/',pretendToBeVisual:true});
 win=dom.window;doc=win.document;
 Object.defineProperty(win,'localStorage',{value:{getItem:k=>k in ls?ls[k]:null,setItem:(k,v)=>{ls[k]=String(v);},removeItem:k=>{delete ls[k];}}});
 win.supabase={createClient:()=>makeClient(db,store)};
 win.console.error=()=>{};
 win.eval(code);await win.__kunaba.ready;
}
const idle=async()=>{for(let i=0;i<4;i++){await win.__kunaba.idle();await new Promise(r=>setTimeout(r,3));}};
const $=s=>doc.querySelector(s), $$=s=>[...doc.querySelectorAll(s)];
const text=()=>doc.getElementById('app').textContent, toast=()=>doc.getElementById('toast').textContent;
async function click(sel,i=0){const el=typeof sel==='string'?$$(sel)[i]:sel;assert(el,'no element '+sel);el.click();await idle();}
// Settings live in the side menu: open it first when the action is not on the page itself.
async function act(a,i=0){if(!$$('[data-act="'+a+'"]')[i]&&$('[data-act="menu"]'))await click('[data-act="menu"]');await click('[data-act="'+a+'"]',i);}
async function submit(form){const f=$('form[data-form="'+form+'"]');assert(f,'no form '+form);f.dispatchEvent(new win.Event('submit',{bubbles:true,cancelable:true}));await idle();}
async function setv(id,v){const el=doc.getElementById(id);assert(el,'no input '+id);el.value=v;}
async function chg(el,v){el.value=v;el.dispatchEvent(new win.Event('change',{bubbles:true}));await idle();}
async function login(e,p){await setv('li-email',e);await setv('li-pass',p);await submit('login');}
const btn=txt=>$$('button').find(b=>b.textContent.trim()===txt);
(async()=>{
 await open();
 assert($('#li-email'),'login screen first');assert(text().includes('Өдөр бүр нэг алхам урагш'),'slogan on login');
 await login('coach@x.mn','wrong');assert(text().includes('буруу'),'wrong password message');
 // forgot password: sends a reset link and never says whether the email exists
 await setv('li-email','coach@x.mn');await act('forgot');assert.equal(doc.getElementById('fg-email').value,'coach@x.mn','email carried over');await setv('fg-email','bad');await act('fgSend');assert(toast().includes('зөв'),'bad email refused');
 await setv('fg-email','Coach@x.mn');await act('fgSend');assert.deepEqual(db.resets,['coach@x.mn']);assert(text().includes('холбоос илгээлээ'),'sent message');await act('forgot');assert(!doc.getElementById('fg-email'),'closed');
 await login('coach@x.mn','coachpass');assert(text().includes('Миний гишүүд · 0'),'coach list: '+text().slice(0,80));
 assert(!$('.drawer'),'menu closed at first');assert(!$$('button').some(b=>b.getAttribute('data-act')==='logout'),'logout is not on the page itself');
 await click('[data-act="menu"]');assert($('.drawer[aria-modal="true"]'),'side menu opens');assert($('.drawer [data-act="logout"]')&&$('.drawer [data-act="lang"]'));
 await click('[data-act="theme"][data-v="light"]');assert.equal(doc.documentElement.getAttribute('data-theme'),'light');assert.equal(ls['kunaba-theme'],'light');assert($('.drawer'),'menu stays open while choosing colours');
 await click('[data-act="theme"][data-v="dark"]');assert(!doc.documentElement.hasAttribute('data-theme'));
 await click('.dr-bg');assert(!$('.drawer'),'tapping outside closes it');
 await act('lang');assert(!$('.drawer'),'menu closes after choosing');assert(text().includes('My members'));await act('lang');assert(text().includes('Миний гишүүд'));
 // add member
 await act('addToggle');await setv('am-name','<img src=x onerror=alert(1)>Саруул');await setv('am-email','Saruul@Mail.mn');await submit('addMember');
 assert.equal(db.t.members.length,1);const M=db.t.members[0];assert.equal(M.email,'saruul@mail.mn');assert(/^K\d{5}$/.test(M.invite_code));
 assert(text().includes(M.invite_code),'invite code shown');assert(!$('img'),'name is escaped');
 assert.equal(db.t.member_months.length,1);assert.equal(db.t.programs.length,1);
 // duplicate email
 await act('cBack');await act('addToggle');await setv('am-name','Б');await setv('am-email','saruul@mail.mn');await submit('addMember');assert(text().includes('аль хэдийн'),'dup blocked');assert.equal(db.t.members.length,1);await act('addToggle');
 // program
 await act('mOpen');
 // monthly schedule: fill from weekdays, then add and remove one day by hand
 await act('plan');assert(text().includes('Хичээлийн сарын хуваарь'));await act('pFill');assert(toast().includes('сонгоно уу'),'fill needs weekdays');
 for(const w of [1,3,5])await click('[data-act="day"][data-w="'+w+'"]');
 await act('pFill');await act('pNext');await act('pFill');
 {const S=db.t.programs[0].data.schedule;assert.equal(S.manual,true);const n=Object.keys(S.dates).length;assert(n>=12,'two months filled: '+n);
  const free=$$('[data-act="pDay"]').find(b=>!S.dates[b.getAttribute('data-d')]);await click(free);await setv('p-time','07:15');await act('pAdd');
  const k=free.getAttribute('data-d');assert.equal(db.t.programs[0].data.schedule.dates[k],'07:15','manual day with its own time');
  await setv('p-time','07:45');await act('pAdd');assert.equal(db.t.programs[0].data.schedule.dates[k],'07:45','adding again changes the time');
  await click('[data-act="pKind"][data-k="cardio"]');doc.getElementById('p-ct').value='ski';await setv('p-time','18:00');await act('pFast');assert.equal(doc.getElementById('p-kind').value,'cardio');assert.equal(doc.getElementById('p-ct').value,'ski','choices kept when toggling');assert.equal(doc.getElementById('p-time').value,'18:00');await act('pAdd');await act('pFast');await click('[data-act="pKind"][data-k="abs"]');await setv('p-time','06:30');await act('pAdd');
  assert.deepEqual(db.t.programs[0].data.schedule.acts[k],[{k:'abs',tm:'06:30'},{k:'cardio',tm:'18:00',ct:'ski',fast:true}],'other kinds saved in time order');assert(text().includes('Кардио · Цана · өлөн үед'));assert(text().includes('Хэвлийн дасгал'));
  await click('[data-act="paDel"][data-i="1"]');assert.equal(db.t.programs[0].data.schedule.acts[k].length,1);
  await click('[data-act="pKind"][data-k="cardio"]');doc.getElementById('p-ct').value='stairs';doc.getElementById('p-min').value='20';await act('pAfter');assert.equal(doc.getElementById('p-kind').value,'cardio','after-session defaults to cardio');assert.equal(doc.getElementById('p-ct').value,'stairs');assert.equal(doc.getElementById('p-min').value,'20','minutes kept');doc.getElementById('p-min').value='500';await act('pAdd');assert(toast().includes('180'),'bad minutes refused');doc.getElementById('p-min').value='20';await act('pAdd');await act('pAfter');doc.getElementById('p-min').value='';
  assert.deepEqual(db.t.programs[0].data.schedule.acts[k],[{k:'abs',tm:'06:30'},{k:'cardio',tm:'07:45',ct:'stairs',after:true,min:20}],'after-session cardio takes the session time');assert(text().includes('Кардио · Шат · бэлтгэлийн дараа шууд · 20 мин'),'shown as right after the session');
  await click('[data-act="paDel"][data-i="1"]');assert.equal(db.t.programs[0].data.schedule.acts[k].length,1);
  await act('pLeave');assert.equal(db.t.leaves.length,1,'coach marks a leave by hand');assert.equal(db.t.leaves[0].session_day,k);assert(text().includes('Чөлөөг цуцлах'));await act('pLeave');assert.equal(db.t.leaves.length,0,'coach cancels it');
  // several days at once
  {const S0=()=>db.t.programs[0].data.schedule, n0=Object.keys(S0().dates).length, free2=$$('[data-act="pDay"]').filter(b=>!S0().dates[b.getAttribute('data-d')]&&!S0().acts[b.getAttribute('data-d')]).slice(-2).map(b=>b.getAttribute('data-d'));assert.equal(free2.length,2);
   await act('pMulti');await click('[data-act="muClear"]');await act('pAdd');assert(toast().includes('сонгоогүй'),'nothing selected');
   for(const d of free2)await click('[data-act="pDay"][data-d="'+d+'"]');assert(text().includes('2 өдөр сонгосон'));await click('[data-act="pKind"][data-k="coach"]');assert(!doc.getElementById('p-ct')&&!$('[data-act="pAfter"]'),'a coach session shows no cardio fields');
   await setv('p-time','09:30');await act('pAdd');assert.equal(S0().dates[free2[0]],'09:30');assert.equal(S0().dates[free2[1]],'09:30','coach session set on both days');assert(toast().includes('2 өдөрт'));
   await click('[data-act="pKind"][data-k="cardio"]');doc.getElementById('p-ct').value='';doc.getElementById('p-min').value='15';await act('pAfter');await act('pAdd');assert.deepEqual(S0().acts[free2[1]],[{k:'cardio',tm:'09:30',after:true,min:15}],'after-session cardio on every selected day');await act('pAfter');
   await click('[data-act="pDay"][data-d="'+free2[0]+'"]');assert(text().includes('1 өдөр сонгосон'),'tap again unselects');await click('[data-act="pDay"][data-d="'+free2[0]+'"]');
   await act('pDel');assert.equal(Object.keys(S0().dates).length,n0,'coach sessions removed from the selected days');
   await act('pMulti');for(const d of free2){await click('[data-act="pDay"][data-d="'+d+'"]');await click('[data-act="paDel"][data-i="0"]');}assert(!S0().acts[free2[0]]&&!S0().acts[free2[1]]);doc.getElementById('p-min').value='';await click('[data-act="pDay"][data-d="'+k+'"]');}
  await act('pDel');assert(!db.t.programs[0].data.schedule.dates[k],'manual day removed');assert.equal(Object.keys(db.t.programs[0].data.schedule.dates).length,n);}
 await act('pPrev');await act('mBackTo');await act('builder');
 assert.deepEqual(db.t.programs[0].data.schedule.days,[1,3,5]);
 await act('tAddW');assert(text().includes('Хөдөлгөөний сан'));
 await click('[data-act="exAdd"][data-k="squat"]');await click('[data-act="exAdd"][data-k="press"]');
 await chg(doc.getElementById('ex-0-sets'),'2');await chg(doc.getElementById('ex-1-sets'),'1');await chg(doc.getElementById('ex-0-kg'),'60');
 await chg(doc.getElementById('b-focus'),'legs');await chg(doc.getElementById('b-note'),'Гүн суу');
 // custom exercise + rename
 await setv('x-mn','Гүүр');await submit('addEx');assert.equal(db.t.coach_library[0].custom.length,1);
 await click('[data-act="rEdit"][data-k="squat"]');await setv('r-mn','Суулт');await setv('r-en','Squat');await submit('rename');assert.equal(db.t.coach_library[0].rename.squat.mn,'Суулт');
 await act('tDone');await act('tAddC');
 {const tdy=new Date();const iso=tdy.getFullYear()+'-'+('0'+(tdy.getMonth()+1)).slice(-2)+'-'+('0'+tdy.getDate()).slice(-2);assert(!doc.getElementById('td-1'),'day and time fields stay folded until asked for');await click('[data-act="tWhen"][data-i="1"]');await chg(doc.getElementById('td-1'),iso);await chg(doc.getElementById('tt-1'),'18:30');assert.equal(db.t.programs[0].data.tasks[1].d,iso);assert.equal(db.t.programs[0].data.tasks[1].tm,'18:30');await chg(doc.getElementById('tc-1'),'stairs');assert.equal(db.t.programs[0].data.tasks[1].ct,'stairs','cardio kind saved');assert(text().includes('Кардио · Шат · 30'));await act('tFast');assert.equal(db.t.programs[0].data.tasks[1].fast,true);assert(text().includes('Кардио · Шат · өлөн үед · 30'),'fasted cardio marked');}
 await act('tAddW');await act('toggleHide');await act('tDone');
 let P=db.t.programs[0].data;assert.equal(P.tasks.length,3);assert.equal(P.tasks[0].ex[0].sets,2);assert.equal(P.tasks[0].note,'Гүн суу');assert.equal(P.tasks[2].hide,true);assert(P.rev>0);
 // months
 await act('mBackTo');
 // package months: add the previous month as paid, use it, then remove it again
 {const nowYm=new Date().getFullYear()*12+new Date().getMonth();assert(text().includes('✓ Ашиглаж байна'));
  assert(!doc.getElementById('mo-ym'),'add-month form stays folded');await click('[data-act="pkForm"][data-k="add"]');
  doc.getElementById('mo-ym').value=String(nowYm-1);doc.getElementById('mo-pack').value='20';await submit('addMonth');assert.equal(db.t.member_months.length,2);
  const prev=db.t.member_months.find(x=>x.ym===nowYm-1);assert(prev&&prev.pack===20&&prev.paid===true,'previous month added as paid');
  await click('[data-act="togglePaid"][data-ym="'+nowYm+'"]');assert.equal(db.t.member_months.find(x=>x.ym===nowYm).paid,true);await click('[data-act="togglePaid"][data-ym="'+nowYm+'"]');
  await click('[data-act="pkUse"][data-ym="'+(nowYm-1)+'"]');assert.equal(db.t.programs[0].data.activeYm,nowYm-1,'coach marks the earlier package as in use');assert($$('[data-act="pkUse"]').length===1&&!$('[data-act="pkUse"][data-ym="'+(nowYm-1)+'"]'),'the earlier month is now marked as in use');
  await click('[data-act="pkDel"][data-ym="'+(nowYm-1)+'"]');assert.equal(db.t.member_months.length,2,'remove needs two taps');await click('[data-act="pkDel"][data-ym="'+(nowYm-1)+'"]');
  assert.equal(db.t.member_months.length,1);assert.equal(db.t.programs[0].data.activeYm,0,'falls back to the calendar month');}
 await act('cBack');await act('logout');assert($('#li-email'));
 // signup with wrong code -> claim screen
 await act('signup');await setv('su-email','saruul@mail.mn');await setv('su-phone','9911 2233');await setv('su-code','K00000');await submit('signup');
 await submit('signup');assert(text().includes('чагтална'),'needs consent');
 doc.getElementById('su-a1').checked=true;doc.getElementById('su-a2').checked=true;await submit('signup');
 await setv('su-name','Саруул');await submit('signup');
 await setv('su-pass','123');await setv('su-pass2','123');await submit('signup');assert(text().includes('6 тэмдэгт'));
 await setv('su-pass','secret1');await setv('su-pass2','secret1');await submit('signup');
 assert($('#cl-code'),'claim screen after wrong code: '+text().slice(0,60));assert(text().includes('таарахгүй'));
 await setv('cl-code',M.invite_code.toLowerCase());await submit('claim');
 assert(text().includes('Саруул'),'home shows name');assert(db.t.members[0].user_id,'claimed');
 assert.equal(db.t.progress[0].data.profile.phone,'99112233');assert(db.t.progress[0].data.profile.agreedAt);
 // first-run guide: four steps, shown once per device, reopenable from the menu
 {assert(text().includes('тавтай морил')&&text().includes('Алхам 1 / 4'),'guide opens on first entry: '+text().slice(0,120));assert(!$('.tabs'),'guide covers the app');
  await act('inNext');assert(text().includes('нүүр дэлгэцэндээ нэмээрэй')&&text().includes('iPhone дээр')&&text().includes('Android дээр'),'install steps for both phones when the device is unknown');
  await act('inNext');assert(text().includes('Сануулгаа асаагаарай')&&text().includes('дэмжихгүй'),'reminder step explains when unsupported');await act('inBack');assert(text().includes('Алхам 2 / 4'));
  await act('inNext');await act('inNext');assert(text().includes('Алхам 4 / 4')&&!$('.link[data-act="inSkip"]'),'last step has no skip link');await act('inSkip');
  assert($('.tabs'),'app after the guide');assert(Object.keys(ls).some(k=>k.indexOf('kunaba-intro-')===0),'remembered on this device');
  await act('inOpen');assert(text().includes('Алхам 1 / 4'),'reopened from the menu');await act('inSkip');}
 assert(text().includes('Дасгал 1 · Хөл'));assert(text().includes('Кардио · Шат · өлөн үед · 30 мин'),'member sees the cardio kind and that it is fasted');assert(text().includes('· 18:30'),'member sees the task day and time');assert(text().includes('Дасгал 2 · Багштай'));assert(text().includes('0 / 3'));
 // cardio 45 on 30 -> 36 pts
 await act('cardio');await setv('min-'+P.tasks[1].id,'45');await submit('cardio');
 assert.equal(db.t.progress[0].data.points,36);assert(text().includes('1 / 3'));
 // workout
 await act('open');assert(text().includes('Суулт'),'renamed exercise visible to member');assert(text().includes('Гүн суу'));
 assert($('[data-act="finish"]').disabled);
 await chg(doc.getElementById('ml-0-0-kg'),'62.5');
 for(let n=0;n<3;n++){const b=$$('[data-act="set"]')[n];b.click();}  // quick taps must all register
 await idle();
 assert(!$('[data-act="finish"]').disabled,'all sets marked after fast taps');
 await act('finish');
 // summary screen after a workout: totals, points, no record on a first log
 assert(text().includes('Дасгал дууслаа!')&&text().includes('нийт өргөсөн')&&text().includes('+50'),'summary screen: '+text().slice(0,200));assert(!$('.tabs'),'summary is its own screen');assert(!text().includes('Шинэ рекорд'),'first log is a baseline, not a record');
 await click('[data-act="go"][data-v="home"]');
 assert.equal(db.t.sessions.length,1);assert.equal(db.t.sessions[0].kind,'solo');assert.equal(db.t.sessions[0].items[0].sets[0].kg,62.5);
 assert.equal(db.t.progress[0].data.points,86);assert(text().includes('2 / 3'));
 assert(text().includes('Өнөөдөр шатаасан'),'calorie card on home');assert(text().includes('≈ 500 ккал'),'estimate = stairs cardio 460 (8.8 x 70 kg x 0.75 h = 462) + workout 40: '+(text().match(/≈ [\d,]+ ккал/)||[''])[0]);
 await act('open');assert($$('[data-act="set"]').every(b=>b.disabled),'finished workout is read-only');await click('[data-act="go"][data-v="home"]');
 // schedule + leave
 await click('[data-act="go"][data-v="schedule"]');assert(text().includes('12 хичээл'));assert(text().includes('Товлосон даалгавар'),'scheduled task list');assert(text().includes('Хэвлийн дасгал'),'member sees the abs workout the coach planned');assert(doc.querySelector('.cal .p'),'task day marked');
 const lv=$$('[data-act="leave"]');assert(lv.length>=3,'upcoming sessions listed');
 await click(lv[lv.length-1]);assert.equal(db.t.leaves.length,1,'leave saved: '+toast());
 {const day=db.t.leaves[0].session_day,same=$$('[data-act="leave"]').filter(b=>b.getAttribute('data-id').slice(0,7)===day.slice(0,7)&&+b.getAttribute('data-ts')-Date.now()>864e5);
  if(same.length>=2){await click(same[same.length-1]);assert.equal(db.t.leaves.length,2,'second leave ok');const third=$$('[data-act="leave"]').filter(b=>b.getAttribute('data-id').slice(0,7)===day.slice(0,7)&&+b.getAttribute('data-ts')-Date.now()>864e5).pop();
   if(third){await click(third);assert.equal(db.t.leaves.length,2,'third leave in a 12-session month refused');assert(toast().includes('чөлөөний эрх'));}
   await click($$('[data-act="unleave"]').pop());assert.equal(db.t.leaves.length,1);}}
 await click('[data-act="go"][data-v="history"]');assert(text().includes('Бие даасан'));
 assert.equal($$('.hx table').length,2,'one table per exercise');assert.equal($$('.hx table')[0].querySelectorAll('tbody tr').length,2,'one row per set');assert(text().includes('нийт өргөсөн'),'session summary');assert(text().includes('≈ 40 ккал'),'per-session estimate in history');
 await click('[data-act="go"][data-v="chat"]');assert(text().includes('зурвас алга'));await setv('ch-in','  Багшаа, <b>маргааш</b> хоцорно  ');await submit('chat');
 assert.equal(db.t.messages.length,1);assert.equal(db.t.messages[0].from_coach,false);assert.equal(db.t.messages[0].body,'Багшаа, <b>маргааш</b> хоцорно');assert(text().includes('<b>маргааш</b>'),'message shown as text');
 await setv('ch-in','   ');await submit('chat');assert.equal(db.t.messages.length,1,'blank not sent');
 await click('[data-act="go"][data-v="home"]');
 // failure: save error -> toast, state reloaded from server
 await act('logout');
 // coach again
 await login('coach@x.mn','coachpass');assert(text().includes('67%'),'coach sees completion');assert(text().includes('Чат 1'),'unread badge on list');assert(text().includes('Өнөөдрийн тойм'),'overview card');assert(text().includes('Төлбөр хүлээгдэж буй · 1'),'unpaid package listed: '+text().slice(0,400));assert(text().includes('1,500,000 ₮'));assert(!text().includes('Идэвхгүй байгаа ·'),'active member is not flagged as quiet');assert(text().includes('Чөлөө хүссэн:'),'leave request on the list');assert($('.card .pill.gold')&&text().includes('Шинэ'),'marked new');assert(text().includes('Гишүүд 2'),'tab counts chat + leave');
 await act('mOpen');assert(win.localStorage.getItem('kunaba-lvseen').includes(db.t.leaves[0].session_day),'opening the member marks it seen');await act('cChat');assert(text().includes('хоцорно'));assert.equal(db.t.messages[0].read,true,'coach read it');await setv('ch-in','За, ойлголоо');await submit('chat');assert.equal(db.t.messages[1].from_coach,true);await act('mBackTo');assert(text().includes('86'),'coach sees points');
 await act('session');await act('dCopy');assert(text().includes('Хийсэн хөдөлгөөн · 2'));
 await chg(doc.getElementById('ds-0-0-kg'),'70');await chg(doc.getElementById('s-note'),'Сайн байлаа');
 db.fail=true;await act('dFinish');assert(toast().includes('Холболт')||toast().includes('Хадгалагдсангүй'),'failure toast: '+toast());assert.equal(db.t.sessions.length,1);
 db.fail=false;await act('refresh').catch(()=>{});
 if(!$('[data-act="dFinish"]')){if($('[data-act="mOpen"]'))await act('mOpen');await act('session');}
 assert(text().includes('Хийсэн хөдөлгөөн · 2'),'draft survived the failure');
 await act('dFinish');assert.equal(db.t.sessions.length,2);assert.equal(db.t.sessions[1].kind,'coach');assert.equal(db.t.sessions[1].items[0].sets[0].kg,70);
 assert(text().includes('100%'),'coach-led task done after session');assert(text().includes('1 орсон'));
 // the coach sets the package in use by hand: last month's, not yet registered, 12 sessions, paid
 {const nowYm=new Date().getFullYear()*12+new Date().getMonth();await click('[data-act="sec"][data-k="left"]');await setv('lf-n','2');await submit('leftFix');assert(text().includes('2 үлдсэн'));
  if(!doc.getElementById('pk-ym'))await click('[data-act="pkForm"][data-k="set"]');
  await chg(doc.getElementById('pk-ym'),String(nowYm-1));doc.getElementById('pk-pack').value='12';doc.getElementById('pk-paid').checked=true;await submit('pkSet');
  assert.equal(db.t.programs[0].data.activeYm,nowYm-1,'package in use set by hand');const r=db.t.member_months.find(x=>x.ym===nowYm-1);assert(r&&r.paid===true&&r.pack===12,'month created as paid');
  assert(text().includes('12 хичээл · 2 үлдсэн'),'hand-corrected sessions left carried over: '+(text().match(/\d+ хичээл · -?\d+ үлдсэн/)||[''])[0]);
  await chg(doc.getElementById('pk-ym'),String(nowYm));assert.equal(doc.getElementById('pk-paid').checked,false,'form shows the chosen month\'s own payment status');await submit('pkSet');assert.equal(db.t.programs[0].data.activeYm,nowYm);
  await click('[data-act="pkDel"][data-ym="'+(nowYm-1)+'"]');await click('[data-act="pkDel"][data-ym="'+(nowYm-1)+'"]');assert.equal(db.t.member_months.length,1);await act('lfReset');await click('[data-act="sec"][data-k="left"]');}
 assert(!doc.getElementById('lf-n'),'correction form is tucked away until opened');await click('[data-act="sec"][data-k="left"]');
 {await setv('lf-n','7');await submit('leftFix');assert(text().includes('7 үлдсэн'),'left corrected by hand');assert(text().includes('Гараар зассан'));const adj=Object.values(db.t.programs[0].data.adjust)[0];assert(adj<0,'stored as a difference: '+adj);
  await setv('lf-n','99');await submit('leftFix');assert(toast().includes('60'),'out of range refused');await act('lfReset');assert.equal(Object.keys(db.t.programs[0].data.adjust).length,0);}assert(text().includes('11 үлдсэн'),'12 minus 1 attended; leave does not use up a session');
 // body measurements + meal advice
 await act('measure');await submit('addMeasure');assert(toast().includes('нэг хэмжээ'),'empty measurement refused');
 await setv('ms-d','2026-09-01');await setv('ms-weight','82.4');await setv('ms-waist','96');await setv('ms-arm','34');await submit('addMeasure');
 assert(text().includes('Эхний хэмжилт'),'single measurement note');
 await setv('ms-weight','78');await setv('ms-waist','90');await setv('ms-arm','35.5');await submit('addMeasure');
 assert.equal(db.t.programs[0].data.measures.length,2);assert.equal(db.t.programs[0].data.measures[0].weight,82.4);
 assert(text().includes('Бүсэлхий −6 см'),'waist diff');assert(text().includes('Бугалга +1.5 см'));assert(text().includes('Жин −4.4 кг'));
 await setv('ms-d','2026-09-01');await setv('ms-waist','97');await submit('addMeasure');assert.equal(db.t.programs[0].data.measures.length,2,'same date replaces');
 await act('msDel');assert.equal(db.t.programs[0].data.measures.length,2);await act('msDel');assert.equal(db.t.programs[0].data.measures.length,1,'delete needs two taps');
 await setv('ms-d','2026-09-01');await setv('ms-weight','82.4');await setv('ms-waist','96');await setv('ms-arm','34');await submit('addMeasure');
 await setv('ms-weight','78');await setv('ms-waist','90');await setv('ms-arm','35.5');await submit('addMeasure');assert.equal(db.t.programs[0].data.measures.length,2);
 await act('mBackTo');await act('meal');assert(text().includes('хоол оруулаагүй'));
 await act('mlAdd');await act('mlAdd');assert.equal(db.t.programs[0].data.meal.plan.length,2);
 {const q=(m,i,f)=>doc.querySelector('[data-ml="'+m+'"][data-it="'+i+'"][data-f="'+f+'"]');
  await chg(q(0,0,'n'),'Цагаан будаа');await chg(q(0,0,'q'),'150');await chg(q(0,0,'u'),'g');await chg(q(0,0,'s'),'dry');
  await click('[data-act="itAdd"][data-m="0"]');await chg(q(0,1,'n'),'<i>Тахианы цээж</i>');await chg(q(0,1,'q'),'120.5');await chg(q(0,1,'s'),'cooked');
  await chg(doc.getElementById('ml-t-0'),'13:00');await chg(doc.getElementById('ml-t-1'),'08:30');await chg(q(1,0,'n'),'Өндөг');await chg(q(1,0,'q'),'3');await chg(q(1,0,'u'),'pc');
  const M=db.t.programs[0].data.meal;assert.deepEqual(M.times,['08:30','13:00'],'reminder times follow the meals');assert.equal(M.plan[0].items[1].q,120.5);assert.equal(M.plan[0].items[0].s,'dry');assert.equal(M.plan[1].items[0].u,'pc');
  await click('[data-act="itAdd"][data-m="1"]');await click('[data-act="itDel"][data-m="1"][data-i="1"]');assert.equal(db.t.programs[0].data.meal.plan[1].items.length,1);}
 await chg(doc.getElementById('b-meal'),'Өглөө: өндөг\n<b>Орой</b>: ногоо');assert(db.t.programs[0].data.meal.text.includes('өндөг'));assert.equal(db.t.programs[0].data.tasks.length,3,'tasks kept');
 assert(db.t.programs[0].data.meal.text.includes('өндөг'));assert.equal(db.t.programs[0].data.tasks.length,3,'tasks kept');await act('mBackTo');
 // contest: announce from the coach list
 await act('cBack');assert.equal($$('.tabs button').length,3,'coach tabs');
 // coach schedule tab: week strip and the day's agenda
 await click('[data-act="cTab"][data-v="cal"]');assert(text().includes('Хичээлийн хуваарь'));assert.equal($$('[data-act="calDay"]').length,7,'seven day chips');
 {const S=db.t.programs[0].data.schedule,keys=Object.keys(S.dates).sort(),td=new Date(),tdk=td.getFullYear()+'-'+('0'+(td.getMonth()+1)).slice(-2)+'-'+('0'+td.getDate()).slice(-2);const fut=keys.find(k=>k>tdk);
  let guard=0;while(!$('[data-act="calDay"][data-d="'+fut+'"]')&&guard++<8)await act('calNext');await click('[data-act="calDay"][data-d="'+fut+'"]');
  assert(text().includes(S.dates[fut]),'session time in the agenda');assert(text().includes('Саруул'));assert(!$('[data-act="calLog"]'),'future sessions cannot be logged yet');
  if(db.t.leaves.some(l=>l.session_day===fut))assert($('.pill.blue'),'leave marked');
  await act('calToday');assert(text().includes('Кардио'),'dated task shows in today agenda');
  await click('.task[data-act="mOpen"]');assert(text().includes('Сарын хуваарь'),'tapping an agenda row opens the member');await act('cBack');assert(text().includes('Хичээлийн хуваарь'),'back returns to the schedule tab');}
 await click('[data-act="cTab"][data-v="more"]');assert(text().includes('Орлого'),'income card');assert(text().includes('1,500,000 ₮'),'income sum');assert(text().includes('зарлагдаагүй'));assert(!db.t.coach_library[0].contest||!db.t.coach_library[0].contest.on);
 await setv('lb-title','12-р сарын уралдаан');await submit('contest');assert.equal(db.t.coach_library[0].contest.on,true);assert.equal(db.t.coach_library[0].custom.length,1,'library kept');
 await act('lbSee');assert(text().includes('С.'),'coach sees board');await click('[data-act="cTab"][data-v="list"]');
 await act('mOpen');
 // new week
 await act('builder');await act('week');await act('week');
 assert(db.t.programs[0].data.rev>P.rev);
 await act('mBackTo');assert(text().includes('0%'),'reset after new week');
 await act('mActive');assert.equal(db.t.members[0].active,false);
 await act('cBack');{const nm=db.t.members[0].name;assert(text().includes('Идэвхгүй · 1'),'inactive counted on its own tab');assert(!$('[data-act="mOpen"][data-id="'+db.t.members[0].id+'"]'),'inactive member not in the active list');
  await click('[data-act="lsTab"][data-v="off"]');assert($('[data-act="mOpen"][data-id="'+db.t.members[0].id+'"]'),'shown under Inactive');await click('[data-act="mOpen"][data-id="'+db.t.members[0].id+'"]');await act('mActive');assert.equal(db.t.members[0].active,true);
  await act('cBack');assert(text().includes('Идэвхгүй гишүүн алга'));await click('[data-act="lsTab"][data-v="on"]');assert($('[data-act="mOpen"][data-id="'+db.t.members[0].id+'"]'),'back in the active list');}
 await act('logout');
 // member after new week: points stay (86 + 50 bonus? no bonus since rev changed before all done... bonus was earned on previous rev)
 await login('saruul@mail.mn','secret1');
 assert(text().includes('0 / 3'),'member tasks reset');
 await act('nOn');assert(toast().includes('дэмжихгүй'),'no push support message in this test browser');assert(doc.querySelector('.tabs .pill'),'member sees unread badge');
 assert(text().includes('12-р сарын уралдаан'),'contest banner on home');assert.equal($$('.tabs button').length,5);assert(!$('.tabs [data-v="board"]'),'board is opened from the home banner');
 await click('[data-act="go"][data-v="board"]');assert(text().includes('Саруул · та'),'own row named');assert(text().includes('186'),'board points');await click('[data-act="go"][data-v="home"]');
 assert(text().includes('Бүсэлхий −6 см'),'member sees body changes');assert(text().includes('Дараагийн хоол'),'next meal on home');assert(!$('[data-act="daily"][data-k="meal"]'),'meal tick moved to the meals tab');
 await click('[data-act="go"][data-v="meals"]');assert(text().includes('Өглөө: өндөг'));assert(text().includes('Хоол 1'));assert(text().includes('Цагаан будаа'));assert(text().includes('150 г'));assert(text().includes('хуурай жин'));assert(text().includes('120.5 г'));assert(text().includes('3 ш'));assert(text().includes('<i>Тахианы цээж</i>'),'food name shown as plain text');assert(text().includes('<b>Орой</b>'),'advice shown as plain text');
 {const before=db.t.progress[0].data.points;await click('[data-act="ate"][data-i="0"]');assert.equal(db.t.progress[0].data.points,before,'no points until all meals are eaten');assert(text().includes('1 / 2'));
  await click('[data-act="ate"][data-i="1"]');assert.equal(db.t.progress[0].data.points,before+10,'all meals eaten: +10 once');await click('[data-act="ate"][data-i="1"]');await click('[data-act="ate"][data-i="1"]');assert.equal(db.t.progress[0].data.points,before+10,'not awarded twice');}
 await click('[data-act="go"][data-v="home"]');assert(text().includes('бүх хоолоо идсэн'));
 {const before=db.t.progress[0].data.points;await click('[data-act="daily"][data-k="water"]');assert.equal(db.t.progress[0].data.points,before+10);
  assert(doc.querySelector('[data-act="daily"][data-k="water"]').disabled,'water once a day');db.t.progress[0].data.points=before;}
 await act('refresh');const pts=db.t.progress[0].data.points;assert.equal(pts,146,'full week bonus (136) plus all meals eaten today (10)');assert.equal(db.t.progress[0].data.streak,1,'streak counted');assert(text().includes('дараалан'),'streak shown');
 // reopen app keeps the session
 await open();assert(text().includes('Саруул'),'session restored');
 // second signup with same email is refused
 await act('logout');await act('signup');await setv('su-email','saruul@mail.mn');await setv('su-phone','99112233');await setv('su-code','K12345');await submit('signup');
 doc.getElementById('su-a1').checked=true;doc.getElementById('su-a2').checked=true;await submit('signup');await setv('su-name','X');await submit('signup');
 await setv('su-pass','secret2');await setv('su-pass2','secret2');await submit('signup');assert(text().includes('бүртгэлтэй'),'taken email');
 // unjoined invite can be deleted with two taps
 await act('suBack');await act('suBack');await act('suBack');await act('suBack');await login('coach@x.mn','coachpass');
 await act('addToggle');await setv('am-name','Түр');await setv('am-email','tur@mail.mn');doc.getElementById('am-pack').value='20';await submit('addMember');
 assert.equal(db.t.member_months.find(x=>x.member_id===db.t.members[1].id).pack,20);
 await act('mDel');assert.equal(db.t.members.length,2);await act('mDel');assert.equal(db.t.members.length,1);
 // ending the contest hides the board from members
 await act('cBack').catch(()=>{});await click('[data-act="cTab"][data-v="more"]');await submit('contest');assert.equal(db.t.coach_library[0].contest.on,false);
 await act('logout');await login('saruul@mail.mn','secret1');assert.equal($$('.tabs button').length,5,'five fixed tabs');assert(!$('[data-act="go"][data-v="board"]'),'no contest entry');assert(!text().includes('уралдаан'));
 // personal records: a heavier top set than any earlier session earns a badge; equal weight does not
 {const mid=db.t.members[0].id;[['2026-10-05',50],['2026-10-19',55],['2026-11-02',55],['2026-11-16',60]].forEach((x,i)=>db.t.sessions.push({id:'rc'+i,member_id:mid,kind:'coach',created_at:x[0]+'T10:00:00Z',items:[{k:'dbbench',sets:[{kg:x[1]-10,reps:10},{kg:x[1],reps:6},{kg:999,reps:0}]}],note:''}));
  await act('refresh');await click('[data-act="go"][data-v="history"]');const badges=$$('.hx').filter(x=>x.textContent.includes('Гантельтай хэвтээ шахалт')).map(x=>x.querySelector('.pill.gold')).filter(b=>b&&b.textContent.includes('рекорд'));assert.equal(badges.length,2,'two records (55 and 60), not the baseline, not the repeat, not a set with no reps: '+badges.length);
  assert(text().includes('Хувийн рекорд')&&text().includes('60 кг'),'best lift listed');await click('[data-act="go"][data-v="home"]');}
 // progress charts: body measurements and lifting weight, one series each, tap a point for its value
 {await click('[data-act="go"][data-v="history"]');assert(text().includes('Ахиц'),'progress card');const svgs=$$('svg[role="img"]');assert(svgs.length>=1,'chart drawn: '+text().slice(0,200));
  assert(svgs[0].querySelector('polyline'),'line');assert.equal(svgs[0].querySelectorAll('circle').length,2,'one marker per measurement');assert(text().includes('82.4')&&text().includes('(−4.4)'),'start, now and change: '+text().slice(0,260));
  await click('[data-act="chMet"][data-f="waist"]');assert(text().includes('(−6)'),'switched to waist');
  const pt=$('[data-act="chPt"][data-i="0"]');assert(pt.getAttribute('aria-label').includes('96'),'point is labelled');await click(pt);assert($('[role="status"]')&&$('[role="status"]').textContent.includes('96'),'tooltip with the exact value');
  await click('[data-act="chPt"][data-i="0"]');assert(!$('[role="status"]'),'tap again hides it');DUMP('progress');await click('[data-act="go"][data-v="home"]');}
 // account page: edit own details, change password
 {const pg=()=>db.t.progress.find(x=>x.member_id===db.t.members[0].id).data.profile;await act('acOpen');assert.equal(doc.getElementById('ac-phone').value,pg().phone);assert(text().includes('saruul@mail.mn'));
  await setv('ac-phone','123');await submit('profile');assert(toast().includes('8 оронтой'));await setv('ac-name','Саруул Б');await setv('ac-phone','9900 1122');doc.getElementById('ac-goal').value='g2';await submit('profile');
  assert.equal(pg().name,'Саруул Б');assert.equal(pg().phone,'99001122');assert.equal(pg().goal,'g2');assert(pg().agreedAt,'other profile fields kept');
  await setv('ac-p1','abc');await setv('ac-p2','abc');await submit('passwd');assert(text().includes('6 тэмдэгт'));await setv('ac-p1','secret7');await setv('ac-p2','secret8');await submit('passwd');assert(text().includes('таарахгүй'));
  await setv('ac-p1','secret7');await setv('ac-p2','secret7');await submit('passwd');assert.equal(db.users.find(u=>u.email==='saruul@mail.mn').password,'secret7','password changed');
  await setv('ac-p1','secret1');await setv('ac-p2','secret1');await submit('passwd');await act('acClose');assert($('.tabs'),'back in the app');assert(text().includes('Саруул Б'),'new name shown');}
 await act('logout');await login('coach@x.mn','coachpass');
 // sign-up with email confirmation: check-your-email card, then the membership links itself on first login
 await act('addToggle');await setv('am-name','Болд');await setv('am-email','bold@mail.mn');await submit('addMember');
 {const nm=db.t.members.find(x=>x.email==='bold@mail.mn');assert(nm&&!nm.user_id);await act('cBack');await act('logout');db.confirm=true;
  await act('signup');await setv('su-email','bold@mail.mn');await setv('su-phone','88112233');await setv('su-code',nm.invite_code);await submit('signup');
  doc.getElementById('su-a1').checked=true;doc.getElementById('su-a2').checked=true;await submit('signup');await setv('su-name','Болд');await submit('signup');
  await setv('su-pass','secret9');await setv('su-pass2','secret9');await submit('signup');
  assert(text().includes('Имэйлээ шалгана уу'),'check-your-email card');assert.equal(doc.getElementById('li-email').value,'bold@mail.mn','email prefilled');assert(!nm.user_id,'not linked before confirming');
  await act('cfResend');assert.deepEqual(db.resends,['signup:bold@mail.mn']);
  await setv('li-pass','secret9');await submit('login');assert(text().includes('баталгаажуулаагүй'),'login blocked until confirmed');
  db.users.find(u=>u.email==='bold@mail.mn').unconfirmed=false;db.confirm=false;
  await setv('li-pass','secret9');await submit('login');assert(nm.user_id,'membership linked from the remembered invite code');assert(!doc.getElementById('cl-code'),'no second code prompt');assert(text().includes('Алхам 1 / 4'),'new member sees the guide');await act('inSkip');
  assert.equal(db.t.progress.find(x=>x.member_id===nm.id).data.profile.phone,'88112233','profile saved after confirming');assert.equal(win.localStorage.getItem('kunaba-pending'),null);
  await act('logout');await login('coach@x.mn','coachpass');}
 // packages: the coach sets sessions, price and leaves; months already registered keep their price
 {await click('[data-act="cTab"][data-v="more"]');assert.equal(doc.getElementById('pc-n-0').value,'12');assert.equal(doc.getElementById('pc-p-1').value,'2500000');
  const m0=db.t.member_months.find(x=>x.member_id===db.t.members[0].id);assert.equal(m0.price,m0.pack===20?2500000:1500000,'month remembers its price');const was=m0.price;
  await act('pcAdd');await setv('pc-n-2','12');await setv('pc-p-2','900000');await submit('packs');assert(toast().includes('Ижил'),'duplicate size refused');
  await setv('pc-n-2','99');await submit('packs');assert(toast().includes('60'),'size out of range');await setv('pc-n-2','8');await setv('pc-l-2','11');await submit('packs');assert(toast().includes('10'),'leaves out of range');
  await setv('pc-l-2','1');await setv('pc-p-0','1600000');await submit('packs');
  assert.deepEqual(db.t.coach_library[0].packs,[{n:8,price:900000,leaves:1},{n:12,price:1600000,leaves:2},{n:20,price:2500000,leaves:3}],'packages saved in order');
  assert.equal(db.t.member_months.find(x=>x.member_id===db.t.members[0].id).price,was,'old month keeps its price');
  await click('[data-act="cTab"][data-v="list"]');await act('addToggle');assert(text().includes('8 хичээл · 900,000 ₮'),'new package offered');
  await setv('am-name','Найм');await setv('am-email','naim@mail.mn');doc.getElementById('am-pack').value='8';await submit('addMember');
  const nm=db.t.members.find(x=>x.email==='naim@mail.mn'), mr=db.t.member_months.find(x=>x.member_id===nm.id);assert.equal(mr.pack,8);assert.equal(mr.price,900000,'new month takes the current price');assert(text().includes('8 хичээл · 900,000 ₮'));
  await act('mDel');await act('mDel');assert(!db.t.members.some(x=>x.email==='naim@mail.mn'));
  await click('[data-act="cTab"][data-v="more"]');await act('pcDel');assert.equal(doc.getElementById('pc-n-0').value,'12','removed from the form');await setv('pc-p-0','1500000');await submit('packs');assert.equal(db.t.coach_library[0].packs.length,2);await click('[data-act="cTab"][data-v="list"]');}
 // backup file: every table, full rows, date remembered
 {let blob=null;win.URL.createObjectURL=b=>{blob=b;return 'blob:x';};win.URL.revokeObjectURL=()=>{};win.HTMLAnchorElement.prototype.click=function(){};
  await click('[data-act="cTab"][data-v="more"]');assert(text().includes('нөөц татаагүй'),'never backed up yet');await act('bkGet');assert(!blob&&text().includes('kunaba-backup-'),'prepared first, saved on a second tap');assert(!win.localStorage.getItem('kunaba-backup-at'));await act('bkSave');assert(blob,'file made');
  const txt=await new Promise(r=>{const fr=new win.FileReader();fr.onload=()=>r(fr.result);fr.readAsText(blob);});const bk=JSON.parse(txt);
  assert.equal(bk.app,'Kunaba');for(const tn of ['members','member_months','programs','progress','sessions','leaves','messages','coach_library'])assert.equal(bk.tables[tn].length,db.t[tn].length,'backup has all of '+tn);
  assert(bk.tables.members.some(m=>m.email==='bold@mail.mn')&&bk.tables.programs[0].data.tasks,'rows are complete');assert(win.localStorage.getItem('kunaba-backup-at'));assert(text().includes('Сүүлд татсан'));await click('[data-act="cTab"][data-v="list"]');}
 // english
 await act('lang');assert(text().includes('My members'));
 console.log('REAL APP TEST OK · points',pts,'· ops',db.log.length);process.exit(0);
})().catch(e=>{console.error('FAIL',e.message);console.error(text&&doc?text().slice(0,300):'');process.exit(1);});
