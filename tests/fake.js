// In-memory stand-in for the Supabase client: just enough of the API the app uses.
const crypto=require('crypto');
const PK={members:['id'],member_months:['member_id','ym'],programs:['member_id'],progress:['member_id'],coach_library:['coach_id'],leaves:['member_id','session_day'],sessions:['id'],coaches:['user_id'],messages:['id']};
function lvLim(pk,db){const l=db.t.coach_library[0],e=l&&Array.isArray(l.packs)&&l.packs.find(x=>x.n===pk);return e?e.leaves:((pk||12)>=20?3:2);}
function makeDb(){return{users:[],fail:false,log:[],t:{coaches:[],members:[],member_months:[],programs:[],progress:[],sessions:[],leaves:[],coach_library:[],messages:[]}};}
function makeClient(db,store){
 let session=store.session||null;
 const clone=o=>JSON.parse(JSON.stringify(o));
 function exec(st){
  return new Promise(res=>setTimeout(()=>{
   if(db.fail)return res({data:null,error:{message:'TypeError: Failed to fetch'}});
   if(!session)return res({data:null,error:{message:'not authenticated',code:'42501'}});
   const rows=db.t[st.tn],match=r=>st.filters.every(([c,v])=>String(r[c])===String(v));
   db.log.push(st.op+' '+st.tn);
   let out=[];
   if(st.op==='select'){out=rows.filter(match);if(st.order)out=out.slice().sort((a,b)=>(a[st.order[0]]<b[st.order[0]]?-1:1)*(st.order[1]?1:-1));if(st.limit)out=out.slice(0,st.limit);if(st.range)out=out.slice(st.range[0],st.range[1]+1);}
   else if(st.op==='insert'||st.op==='upsert'){
    const p=clone(st.payload),pk=PK[st.tn],ex=rows.find(r=>pk.every(k=>p[k]!==undefined&&String(r[k])===String(p[k])));
    if(ex){if(st.op==='insert')return res({data:null,error:{message:'duplicate key',code:'23505'}});Object.assign(ex,p);out=[ex];}
    else{
     if(st.tn==='members'){if(rows.some(r=>r.coach_id===p.coach_id&&r.email===p.email))return res({data:null,error:{message:'duplicate key',code:'23505'}});Object.assign(p,{id:crypto.randomUUID(),user_id:null,active:true,attended:0,joined_at:null,created_at:new Date().toISOString(),...p});}
     if(st.tn==='sessions'){p.id=crypto.randomUUID();p.created_at=new Date(Date.now()+db.t.sessions.length).toISOString();if(!['coach','solo'].includes(p.kind))return res({data:null,error:{message:'check',code:'23514'}});}
     if(st.tn==='messages'){if(!p.body||p.body.length>1000)return res({data:null,error:{message:'check',code:'23514'}});p.id=crypto.randomUUID();p.read=false;p.created_at=new Date(Date.now()+db.t.messages.length).toISOString();}
     if(st.tn==='leaves'&&!db.t.coaches.some(c=>c.user_id===session.user.id)){if(rows.filter(r=>r.member_id===p.member_id&&r.session_day.slice(0,7)===p.session_day.slice(0,7)).length>=lvLim((db.t.member_months.find(m=>m.member_id===p.member_id&&m.ym===(+p.session_day.slice(0,4))*12+(+p.session_day.slice(5,7))-1)||{}).pack,db))return res({data:null,error:{message:'leave_limit_reached'}});}
     if(st.tn==='member_months'&&!(Number.isInteger(p.pack)&&p.pack>=1&&p.pack<=60))return res({data:null,error:{message:'check',code:'23514'}});
     rows.push(p);out=[p];}}
   else if(st.op==='update'){out=rows.filter(match);out.forEach(r=>Object.assign(r,clone(st.payload)));}
   else if(st.op==='delete'){out=rows.filter(match);db.t[st.tn]=rows.filter(r=>!match(r));}
   out=clone(out);
   if(st.single==='maybe')return res({data:out[0]||null,error:null});
   if(st.single==='one')return res(out.length===1?{data:out[0],error:null}:{data:null,error:{message:'not one row'}});
   res({data:st.op==='select'||st.returning?out:null,error:null});
  },1));
 }
 function from(tn){
  const st={tn,op:'select',filters:[],order:null,limit:null,single:null,payload:null,returning:false};
  const b={select(){if(st.op!=='select')st.returning=true;return b;},insert(p){st.op='insert';st.payload=p;return b;},upsert(p){st.op='upsert';st.payload=p;return b;},update(p){st.op='update';st.payload=p;return b;},delete(){st.op='delete';return b;},
   eq(c,v){st.filters.push([c,v]);return b;},order(c,o){st.order=[c,o?o.ascending:true];return b;},limit(n){st.limit=n;return b;},range(x,y){st.range=[x,y];return b;},maybeSingle(){st.single='maybe';return b;},single(){st.single='one';return b;},then(a,r){return exec(st).then(a,r);}};
  return b;
 }
 const setS=u=>{session=u?{user:{id:u.id,email:u.email}}:null;store.session=session;};
 return{from,
  rpc(name,args){return new Promise(res=>setTimeout(()=>{if(db.fail)return res({data:null,error:{message:'Failed to fetch'}});
   if(name==='mark_read'){const isCoach=db.t.coaches.some(c=>session&&c.user_id===session.user.id);db.t.messages.forEach(x=>{if(x.member_id===args.mid&&x.from_coach!==isCoach)x.read=true;});return res({data:null,error:null});}
   if(name==='leaderboard'){const lib=db.t.coach_library[0];if(!session||!lib||!lib.contest||lib.contest.on!==true)return res({data:[],error:null});
    return res({data:db.t.members.filter(m=>m.active&&m.user_id).map(m=>{const pr=(db.t.progress.find(x=>x.member_id===m.id)||{data:{}}).data;return{initial:((pr.profile&&pr.profile.name)||m.name).trim().slice(0,1).toUpperCase()+'.',pct:50,points:(pr.points||0)+50*db.t.sessions.filter(x=>x.member_id===m.id&&x.kind==='coach').length,is_me:m.user_id===session.user.id};}),error:null});}
   if(name!=='claim_member'||!session)return res({data:null,error:{message:'no'}});
   const m=db.t.members.find(r=>!r.user_id&&r.email.toLowerCase()===session.user.email.toLowerCase()&&r.invite_code===String(args.code).trim().toUpperCase());
   if(m){m.user_id=session.user.id;m.joined_at=new Date().toISOString();}res({data:m?m.id:null,error:null});},1));},
  auth:{
   async getSession(){return{data:{session},error:null};},
   async signInWithPassword({email,password}){if(db.fail)return{data:{},error:{message:'Failed to fetch'}};const u=db.users.find(x=>x.email===email.toLowerCase()&&x.password===password);if(!u)return{data:{user:null,session:null},error:{message:'Invalid login credentials'}};if(u.unconfirmed)return{data:{user:null,session:null},error:{message:'Email not confirmed'}};setS(u);return{data:{user:session.user,session},error:null};},
   async resend({type,email}){db.resends=(db.resends||[]);db.resends.push(type+':'+email);return{data:{},error:null};},
   async resetPasswordForEmail(email){db.resets=(db.resets||[]);db.resets.push(String(email).toLowerCase());return{data:{},error:null};},
   async updateUser({password}){if(!session)return{data:{},error:{message:'Auth session missing'}};const u=db.users.find(x=>x.id===session.user.id);u.password=password;return{data:{user:session.user},error:null};},
   async signUp({email,password}){if(db.users.some(x=>x.email===email.toLowerCase()))return{data:{},error:{message:'User already registered'}};const u={id:crypto.randomUUID(),email:email.toLowerCase(),password};db.users.push(u);if(db.confirm){u.unconfirmed=true;return{data:{user:{id:u.id},session:null},error:null};}setS(u);return{data:{user:session.user,session},error:null};},
   async signOut(){setS(null);return{error:null};}}};
}
module.exports={makeDb,makeClient};
