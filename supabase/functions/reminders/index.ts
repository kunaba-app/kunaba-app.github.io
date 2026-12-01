// Kunaba · автомат сануулга илгээгч.
// 1) Цагийн хуваариас (x-cron-secret толгойтой) дуудагдахад: цаг нь болсон сануулгуудыг илгээнэ.
// 1b) Мэдээллийн сангаас (мөн x-cron-secret) event-тэй дуудагдахад: гишүүн чат бичсэн, чөлөө хүссэн/цуцалсныг багшийн утсанд мэдэгдэнэ.
// 2) Нэвтэрсэн хэрэглэгч дуудахад: зөвхөн тэр хэрэглэгчийн утсанд туршилтын мэдэгдэл илгээнэ.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "jsr:@supabase/server@^1";
import webpush from "npm:web-push@3.6.7";

const cors = {
  "Access-Control-Allow-Origin": "https://kunaba.app",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
const b64u = (buf: ArrayBuffer) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

// deno-lint-ignore no-explicit-any
type DB = any;
type Sub = { id: string; member_id: string | null; user_id: string; endpoint: string; p256dh: string; auth: string; tz: string };

async function config(admin: DB) {
  let { data: c, error } = await admin.from("push_config").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error("config: " + error.message);
  if (!c) throw new Error("push_config row missing");
  if (!c.vapid_public || !c.vapid_private) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pub = b64u(await crypto.subtle.exportKey("raw", kp.publicKey));
    const jwk = await crypto.subtle.exportKey("jwk", kp.privateKey);
    // Only fills empty keys, so two runs at once cannot leave two different key pairs.
    await admin.from("push_config").update({ vapid_public: pub, vapid_private: jwk.d }).eq("id", 1).is("vapid_public", null);
    c = (await admin.from("push_config").select("*").eq("id", 1).single()).data;
  }
  webpush.setVapidDetails("mailto:kunabahealth@gmail.com", c.vapid_public, c.vapid_private);
  return c;
}

function local(tz: string, at = new Date()): { day: string; min: number; wd: number } {
  const p: Record<string, string> = {};
  try {
    const f = new Intl.DateTimeFormat("en-CA", {
      timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short",
    });
    for (const x of f.formatToParts(at)) p[x.type] = x.value;
  } catch (_e) {
    return local("Asia/Ulaanbaatar", at);
  }
  return {
    day: p.year + "-" + p.month + "-" + p.day,
    min: +p.hour * 60 + +p.minute,
    wd: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday),
  };
}
const hm = (s: unknown) => {
  const m = /^(\d\d):(\d\d)$/.exec(typeof s === "string" ? s : "");
  return m ? +m[1] * 60 + +m[2] : null;
};

async function send(admin: DB, sub: Sub, payload: { title: string; body: string; tag: string }, errors: string[]) {
  try {
    await webpush.sendNotification(
      { endpoint: sub.endpoint, keys: { p256dh: sub.p256dh, auth: sub.auth } },
      JSON.stringify(payload),
      { TTL: 3600, urgency: "high" }, // deliver promptly; keep trying for an hour if the phone is offline
    );
    return true;
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) await admin.from("push_subs").delete().eq("id", sub.id);
    errors.push(String(code ?? "") + " " + String((e as Error).message ?? e).slice(0, 120));
    return false;
  }
}

async function runSchedule(admin: DB) {
  const errors: string[] = [];
  const { data: subs, error } = await admin.from("push_subs").select("*");
  if (error) throw new Error("subs: " + error.message);
  const byMember = new Map<string, Sub[]>();
  for (const s of (subs ?? []) as Sub[]) {
    if (!s.member_id) continue; // a coach's phone: no schedule reminders
    byMember.set(s.member_id, [...(byMember.get(s.member_id) ?? []), s]);
  }
  const ids = [...byMember.keys()];
  if (!ids.length) return { members: 0, sent: 0, errors };
  const [mem, prog, pr, lv] = await Promise.all([
    admin.from("members").select("id,name,active").in("id", ids),
    admin.from("programs").select("member_id,data").in("member_id", ids),
    admin.from("progress").select("member_id,data").in("member_id", ids),
    admin.from("leaves").select("member_id,session_day").in("member_id", ids),
  ]);
  let sent = 0;
  for (const m of mem.data ?? []) {
    if (!m.active) continue;
    const list = byMember.get(m.id)!;
    const now = local(list[0].tz);
    if (now.min < 8 * 60 || now.min >= 22 * 60) continue; // quiet hours
    const due = (t: number | null) => t !== null && now.min >= t && now.min < t + 15;
    const p = (prog.data ?? []).find((x: DB) => x.member_id === m.id)?.data ?? {};
    const g = (pr.data ?? []).find((x: DB) => x.member_id === m.id)?.data ?? {};
    const name = String(g.profile?.name || m.name).slice(0, 30);
    const items: { key: string; body: string }[] = [];
    const water: { key: string; body: string }[] = [];
    // The member can switch off each kind of reminder in the app menu (absent = on).
    const nf = (g.profile?.notif && typeof g.profile.notif === "object") ? g.profile.notif : {};
    const wantTrain = nf.train !== false, wantMeal = nf.meal !== false, wantWater = nf.water !== false;
    if (wantWater && !g.daily?.[now.day]?.water) {
      // A different caring line for each of the three water reminders.
      const waterText: Record<number, string> = {
        10: ", усаа уугаарай. Өдрөө сэргэг эхлүүлээрэй.",
        13: ", усаа уухаа мартаагүй биз дээ?",
        16: ", усаа уугаарай. Бие тань танд баярлана.",
      };
      for (const h of [10, 13, 16]) {
        if (due(h * 60)) water.push({ key: "water-" + h, body: name + waterText[h] });
      }
    }
    // Meals the coach set a time for: a caring nudge 30 minutes before, unless the member already ticked that meal.
    const plan: DB[] = Array.isArray(p.meal?.plan) ? p.meal.plan.slice(0, 8) : [];
    const eaten: unknown[] = Array.isArray(g.daily?.[now.day]?.eaten) ? g.daily[now.day].eaten : [];
    if (!wantMeal) {
      // meal reminders switched off
    } else if (plan.length) {
      plan.forEach((ml, i) => {
        const v = hm(ml?.t);
        if (v === null || !due(v - 30) || eaten[i]) return;
        const foods = (Array.isArray(ml.items) ? ml.items : []).map((x: DB) => String(x?.n || "").trim()).filter(Boolean).slice(0, 3).join(", ");
        items.push({
          key: "meal-" + i,
          body: name + ", 30 минутын дараа " + (i + 1) + "-р хоолны цаг (" + ml.t + ")." + (foods ? " Өнөөдрийн цэс: " + foods + "." : "") +
            " Хоолоо цагтаа идээрэй, биедээ анхаарал тавиарай.",
        });
      });
    } else {
      // older data: only meal times, no structured plan
      const times: unknown[] = Array.isArray(p.meal?.times) ? p.meal.times.slice(0, 3) : [];
      times.forEach((t, i) => {
        const v = hm(t);
        if (v !== null && due(v - 30)) {
          items.push({ key: "meal-" + i, body: name + ", 30 минутын дараа хоолны цаг. Хоолоо цагтаа идээрэй, биедээ анхаарал тавиарай." });
        }
      });
    }
    // Once the coach uses the monthly calendar (manual), only the dates set there count.
    const manual = p.schedule?.manual === true;
    const st = manual ? hm(p.schedule?.dates?.[now.day]) : hm(p.schedule?.time);
    const planned = manual ? st !== null : Array.isArray(p.schedule?.days) && p.schedule.days.includes(now.wd);
    const onLeave = (lv.data ?? []).some((x: DB) => x.member_id === m.id && x.session_day === now.day);
    if (wantTrain && planned && !onLeave && st !== null && due(st - 60)) {
      items.push({ key: "session", body: name + ", 1 цагийн дараа багштай хичээлтэй. Таныг хүлээж байна." });
    }
    const ctNames: Record<string, string> = {
      tread: "гүйлтийн зам", stairs: "шат", ski: "цана", ellip: "эллипс", bike: "дугуй", row: "сэлүүрт тренажёр",
      rope: "дээс", walk: "гадаа алхалт", run: "гадаа гүйлт", swim: "усанд сэлэлт",
    };
    const ctOf = (v: unknown) => (typeof v === "string" && ctNames[v] ? " (" + ctNames[v] + ")" : "");
    // Solo workout, cardio or abs the coach put on today's calendar: remind 30 minutes before.
    const kinds: Record<string, string> = { solo: "бие даасан дасгал", cardio: "кардио", abs: "хэвлийн дасгал" };
    const acts: DB[] = Array.isArray(p.schedule?.acts?.[now.day]) ? p.schedule.acts[now.day].slice(0, 4) : [];
    for (const a of acts) {
      const v = hm(a?.tm);
      // "Right after the coach session" entries have no clock time of their own: the session reminder covers them.
      if (a?.after === true) continue;
      if (!wantTrain || v === null || !kinds[a?.k] || !due(v - 30)) continue;
      items.push({ key: "act-" + a.k + "-" + a.tm, body: name + ", 30 минутын дараа " + kinds[a.k] + (a.k === "cardio" ? ctOf(a.ct) + (a.fast === true ? " өлөн үедээ" : "") : "") + " хийх цаг (" + a.tm + "). Амжилт хүсье!" });
    }
    // Tasks the coach put on a day and time: remind 30 minutes before, unless already done.
    const tk: DB[] = Array.isArray(p.tasks) ? p.tasks : [];
    const sameWeek = g.rev === p.rev;
    for (const k of tk) {
      const v = hm(k?.tm);
      if (!wantTrain || k?.d !== now.day || v === null || !due(v - 30)) continue;
      if (sameWeek && g.tasks?.[k.id]?.done) continue;
      const what = k.type === "c" ? "кардио" + ctOf(k.ct) + (k.fast === true ? " өлөн үедээ" : "") + " " + (Number(k.min) || 0) + " минут" : "дасгал";
      items.push({ key: "task-" + String(k.id).slice(0, 40), body: name + ", 30 минутын дараа " + what + " хийх цаг. Амжилт хүсье!" });
    }
    items.push(...water); // water last, so the daily cap never drops a meal or session reminder for it
    if (!items.length) continue;
    const { data: logged } = await admin.from("push_log").select("key").eq("member_id", m.id).eq("day", now.day);
    let count = (logged ?? []).length;
    for (const it of items) {
      if (count >= 6) break; // daily cap
      if ((logged ?? []).some((x: DB) => x.key === it.key)) continue;
      const ins = await admin.from("push_log").insert({ member_id: m.id, day: now.day, key: it.key });
      if (ins.error) continue; // another run already took it
      count++;
      for (const s of list) if (await send(admin, s, { title: "Kunaba", body: it.body, tag: it.key }, errors)) sent++;
    }
  }
  return { members: ids.length, sent, errors };
}

// A member wrote in chat, asked for leave, or cancelled a leave: tell the coach's phones.
async function runEvent(admin: DB, ev: DB) {
  const errors: string[] = [];
  const kind = String(ev?.event ?? "");
  const mid = String(ev?.member_id ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(mid) || !["chat", "leave", "unleave"].includes(kind)) return { event: kind, sent: 0, errors: ["bad event"] };
  const { data: m } = await admin.from("members").select("id,name,coach_id").eq("id", mid).maybeSingle();
  if (!m?.coach_id) return { event: kind, sent: 0, errors };
  const { data: subs } = await admin.from("push_subs").select("*").eq("user_id", m.coach_id).is("member_id", null);
  if (!(subs ?? []).length) return { event: kind, sent: 0, errors };
  const { data: pr } = await admin.from("progress").select("data").eq("member_id", mid).maybeSingle();
  const name = String(pr?.data?.profile?.name || m.name).slice(0, 30);
  const dm = /^(\d{4})-(\d\d)-(\d\d)$/.exec(String(ev?.day ?? ""));
  const day = dm ? +dm[2] + "-р сарын " + +dm[3] : "";
  let body = "";
  if (kind === "chat") {
    const { data: last } = await admin.from("messages").select("body").eq("member_id", mid).eq("from_coach", false).order("created_at", { ascending: false }).limit(1);
    const txt = String(last?.[0]?.body ?? "").replace(/\s+/g, " ").trim();
    body = name + ": " + (txt.length > 90 ? txt.slice(0, 90) + "…" : txt || "шинэ зурвас");
  } else if (kind === "leave") {
    body = name + " " + (day ? day + "-нд " : "") + "чөлөө хүслээ.";
  } else {
    body = name + " " + (day ? day + "-ний " : "") + "чөлөөгөө цуцаллаа.";
  }
  let sent = 0;
  for (const s of (subs ?? []) as Sub[]) {
    if (await send(admin, s, { title: kind === "chat" ? "Kunaba · зурвас" : "Kunaba · чөлөө", body, tag: kind + "-" + mid + "-" + Date.now() }, errors)) sent++;
  }
  return { event: kind, sent, errors };
}

const handler = withSupabase({ auth: ["user", "none"] }, async (req: Request, ctx: DB) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  try {
    const admin = ctx.supabaseAdmin;
    const c = await config(admin);
    const secret = req.headers.get("x-cron-secret");
    if (secret) {
      if (secret !== c.cron_secret) return json({ error: "forbidden" }, 403);
      let ev: DB = null;
      try { ev = await req.json(); } catch (_e) { ev = null; }
      if (ev && typeof ev === "object" && ev.event) return json(await runEvent(admin, ev));
      return json(await runSchedule(admin));
    }
    const uid = ctx.authMode === "user" ? (ctx.userClaims?.id ?? ctx.jwtClaims?.sub) : null;
    if (!uid) return json({ error: "unauthorized" }, 401);
    const { data: subs } = await admin.from("push_subs").select("*").eq("user_id", uid);
    const errors: string[] = [];
    let sent = 0;
    for (const s of (subs ?? []) as Sub[]) {
      const ok = await send(admin, s, { title: "Kunaba", body: "Сануулга ажиллаж байна. Өдөр бүр нэг алхам урагш!", tag: "test" }, errors);
      if (ok) sent++;
    }
    return json({ subs: (subs ?? []).length, sent, errors });
  } catch (e) {
    return json({ error: String((e as Error).message ?? e).slice(0, 200) }, 500);
  }
});

export default {
  fetch: (req: Request, ...rest: unknown[]) =>
    req.method === "OPTIONS" ? new Response("ok", { headers: cors }) : (handler as DB)(req, ...rest),
};
