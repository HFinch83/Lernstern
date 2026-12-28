// Lernstern-Sync: speichert Sternezahlen (/sync) und die Bauwelten der Kinder zum Besuchen (/welt).
// Keine Namen im Klartext, keine Fotos. Jeder Eintrag liegt unter dem SHA-256 des Familien-Codes.
// Sterne wachsen nur, deshalb genügt beim Abgleich "größter Wert gewinnt" (Max-Merge).
const MAX = 16384;
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', ...CORS } });
const K = /^[a-z0-9_]{1,24}$/;
const num = v => (Number.isFinite(v) && v >= 0 && v <= 1e6 ? Math.floor(v) : 0);

// Nur die erwartete Struktur durchlassen: e{gerät{fach:n}}, u{gerät{klasse:n}}, b{fach:n}, ub{klasse:n},
// g{kind:n} = alle Taler, die die Eltern dem Kind bisher geschenkt haben (wächst nur, deshalb passt Max-Merge)
// gs{kind_tag:zeit}, gu{kind_tag:zeit} = Tagesziel erreicht bzw. zurückgenommen (für die Serie)
// lb{fach:n} = verdiente Sterne beim letzten Level-Reset, bd{kind_abzeichen:tag} = Abzeichen, bs{kind:n} = längste Serie
// aq{gerät{kind:n}} = beantwortete Fragen je Gerät, aqb{kind:n} = Abzug durch Zurücksetzen
// pa{kind:zeit}, pe{kind:zeit} = Pause fürs Tagesziel zuletzt an- bzw. ausgeschaltet (an, wenn pa > pe)
// mg{gerät{"g"+ziel:zeit}} = Tagesziel-Einstellungen, mq{gerät{id:n}} = heutige Antworten je Gerät, mqb{id:n} = Abzug durch Zurücksetzen
function clean(d) {
  const out = { e: {}, u: {}, b: {}, ub: {}, g: {}, mg: {}, mq: {}, mqb: {}, gs: {}, gu: {}, lb: {}, bd: {}, bs: {}, aq: {}, aqb: {}, pa: {}, pe: {} };
  if (!d || typeof d !== 'object') return out;
  for (const sec of ['e', 'u', 'mg', 'mq', 'aq']) {
    const s = d[sec];
    if (!s || typeof s !== 'object') continue;
    for (const dv of Object.keys(s).filter(x => K.test(x)).slice(0, 20)) {
      const src = s[dv], o = {};
      if (src && typeof src === 'object') for (const k of Object.keys(src).filter(x => K.test(x)).slice(0, 60)) o[k] = num(src[k]);
      out[sec][dv] = o;
    }
  }
  for (const sec of ['b', 'ub', 'g', 'mqb', 'gs', 'gu', 'lb', 'bd', 'bs', 'aqb', 'pa', 'pe']) {
    const s = d[sec];
    if (s && typeof s === 'object') for (const k of Object.keys(s).filter(x => K.test(x)).slice(0, 140)) out[sec][k] = num(s[k]);   // 140: gs/gu haben 2 Kinder mal 60 Tage
  }
  return out;
}
const mx = (a, b) => {
  if ((a && typeof a === 'object') || (b && typeof b === 'object')) {
    const o = {};
    for (const k of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) o[k] = mx((a || {})[k], (b || {})[k]);
    return o;
  }
  return Math.max(+a || 0, +b || 0);
};
const ss = o => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(x => [x, v[x]])) : v));

// ---------- Speicher ----------
// Mit der Bindung DB liegt alles in D1 (kostenlos 100.000 geschriebene Zeilen am Tag), ohne sie wie früher in KV (1000 Schreibzugriffe).
// Umzug: Fehlt ein Eintrag in D1, wird er einmal aus KV geholt und in D1 abgelegt. KV wird danach nur noch gelesen, nie beschrieben.
// v = NULL heißt gelöscht. Die Zeile bleibt stehen, sonst käme der alte Eintrag aus KV zurück.
let tab = null;   // Tabelle einmal je Start des Workers anlegen
const table = env => tab || (tab = env.DB.prepare('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT) WITHOUT ROWID').run().catch(e => { tab = null; throw e; }));
const d1Put = (env, key, s) => env.DB.prepare('INSERT INTO kv (k, v) VALUES (?1, ?2) ON CONFLICT (k) DO UPDATE SET v = ?2').bind(key, s).run();
async function load(env, key) {
  if (!env.DB) return env.KV.get(key, 'json');
  await table(env);
  const sel = () => env.DB.prepare('SELECT v FROM kv WHERE k = ?1').bind(key).first();
  let row = await sel();
  if (!row && env.KV) {
    const old = await env.KV.get(key);
    if (old !== null) {
      // OR IGNORE: hat ein anderes Gerät inzwischen gespeichert, gilt dessen Stand
      try { await env.DB.prepare('INSERT OR IGNORE INTO kv (k, v) VALUES (?1, ?2)').bind(key, old).run(); row = await sel(); } catch (e) { row = { v: old }; }
    }
  }
  return row && row.v ? JSON.parse(row.v) : null;
}
// Ist das Tageslimit erreicht, wirft der Speicher einen Fehler: dann false statt Absturz.
async function put(env, key, s) {
  try {
    if (env.DB) { await table(env); await d1Put(env, key, s); } else await env.KV.put(key, s);
    return true;
  } catch (e) { return false; }
}
async function del(env, key) {
  if (env.DB) { await table(env); await d1Put(env, key, null); } else await env.KV.delete(key);
}

// ---------- Besuch: Bauwelt je Kind ----------
// Das Kind ist nur ein Kürzel (20 Hex-Zeichen, Hash aus Familien-Code und Name).
// p:<familie>   {kind:{s:zuletzt online (0 = getrennt), w:Welt zuletzt geändert}}  (höchstens 6 Kinder)
// Online ist nur, wer in der App „Verbinden“ gedrückt hat; „Trennen“ (off) löscht die geteilte Welt.
// w:<familie>:<kind>   {t, w:[Bauten]}   (Taler und Sterne gehören nicht dazu)
const MAXW = 480000, KID = /^[a-f0-9]{20}$/, SEEN = 90000, SEEN2 = 300000;
const LIMIT = () => J({ error: 'limit' }, 503);
const ts = v => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
async function welt(body, env) {
  if (!KID.test(body.me || '')) return J({ error: 'bad kid' }, 400);
  const now = Date.now(), pk = 'p:' + body.id, raw = await load(env, pk), p = {};
  if (raw && typeof raw === 'object') for (const k of Object.keys(raw).filter(x => KID.test(x)).slice(0, 6)) p[k] = { s: ts(raw[k] && raw[k].s), w: ts(raw[k] && raw[k].w) };
  if (!p[body.me]) { if (Object.keys(p).length >= 6) return J({ error: 'full' }, 400); p[body.me] = { s: 0, w: 0 }; }
  const e = p[body.me];
  let dirty = false;
  if (body.off) {   // "Trennen": sofort offline, geteilte Welt löschen
    await del(env, 'w:' + body.id + ':' + body.me);
    p[body.me] = { s: 0, w: 0 };
    if (!await put(env, pk, JSON.stringify(p))) return LIMIT();
    return J({ now, p });
  }
  if (body.w !== undefined) {
    if (!Array.isArray(body.w) || body.w.length > 24) return J({ error: 'bad world' }, 400);
    const s = JSON.stringify({ t: now, w: body.w });
    if (s.length > MAXW) return J({ error: 'too large' }, 413);
    if (!await put(env, 'w:' + body.id + ':' + body.me, s)) return LIMIT();
    e.w = now;   // wird mit der nächsten Online-Meldung gespeichert (spart einen Schreibzugriff)
  }
  // "online" ab App v1.30 (sp) höchstens alle 5 Minuten schreiben, bei älteren Apps alle 90 s
  if (now - e.s > (body.sp ? SEEN2 : SEEN)) { e.s = now; dirty = true; }
  if (dirty) await put(env, pk, JSON.stringify(p));
  const out = { now, p };
  if (KID.test(body.get || '')) out.w = await load(env, 'w:' + body.id + ':' + body.get);
  return J(out);
}

// ---------- Stadt je Kind (/stadt) ----------
// st:<familie>:<kind>  {t, lib, coin, start, gseen, gnote, mz, pd}. Wer zuletzt geändert hat (größere Zeit t), gewinnt.
// mz = Buch der verpassten Tagesziele {d: geprüft bis Tag, n: bis Tag gelesen, b{tag:Taler}, s{tag:[Stadt,Gebäude]}}
// pd = schon bezahlte Aufgaben, je Aufgabe 8 Zeichen (5 Aufgabe, 3 Tag)
const PD = /^(?:[\w-]{8}){1,25000}$/;
const KIDN = /^[a-z]{1,16}$/, TAG = /^\d{1,5}$/, GID = /^[a-z0-9]{1,24}$/;
function cleanMz(m) {
  if (!m || typeof m !== 'object') return undefined;
  const o = { d: num(m.d), n: num(m.n), b: {}, s: {} };
  for (const k of Object.keys(m.b || {}).filter(x => TAG.test(x)).slice(-60)) o.b[k] = num(m.b[k]);
  for (const k of Object.keys(m.s || {}).filter(x => TAG.test(x)).slice(-60)) {
    const v = m.s[k];
    if (Array.isArray(v) && GID.test(v[0]) && GID.test(v[1])) o.s[k] = [v[0], v[1]];
  }
  return o;
}
async function stadt(body, env) {
  if (!KIDN.test(body.kid || '')) return J({ error: 'bad kid' }, 400);
  const key = 'st:' + body.id + ':' + body.kid;
  const cur = await load(env, key);
  if (body.put) {
    const p = body.put || {};
    const st = { t: ts(p.t), lib: Array.isArray(p.lib) ? p.lib : [], coin: num(p.coin), start: num(p.start), gseen: num(p.gseen), gnote: num(p.gnote) };
    // Ältere Apps kennen mz nicht: dann bleibt das gespeicherte Buch erhalten
    const mz = cleanMz(p.mz) || (cur && cur.mz);
    if (mz) st.mz = mz;
    // Ebenso pd
    const pd = typeof p.pd === 'string' && PD.test(p.pd) ? p.pd : cur && cur.pd;
    if (pd) st.pd = pd;
    const s = JSON.stringify(st);
    if (s.length > MAXW) return J({ error: 'too large' }, 413);
    if (!cur || st.t >= ts(cur.t)) return (await put(env, key, s)) ? J({ state: st }) : LIMIT();
    return J({ state: cur });
  }
  return J({ state: cur || null });
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const url = new URL(req.url);
    const isW = url.pathname === '/welt';
    const isS = url.pathname === '/stadt';
    if (req.method !== 'POST' || (url.pathname !== '/sync' && !isW && !isS)) return J({ error: 'not found' }, 404);
    const txt = await req.text();
    if (txt.length > ((isW || isS) ? MAXW + 2000 : MAX)) return J({ error: 'too large' }, 413);
    let body;
    try { body = JSON.parse(txt); } catch { return J({ error: 'bad json' }, 400); }
    if (!body || !/^[a-f0-9]{64}$/.test(body.id || '')) return J({ error: 'bad id' }, 400);
    if (isW) return welt(body, env);
    if (isS) return stadt(body, env);
    const key = 'f:' + body.id;
    const old = clean(await load(env, key));
    const merged = mx(old, clean(body.data));
    // Tageszählung: nur die letzten Tage behalten (Tag = Tage seit 2020-01-01, wie in motiv.js)
    const cut = Math.floor((Date.now() - Date.UTC(2020, 0, 1)) / 86400000) - 2;
    const oldDay = k => +k.split('_').pop() < cut;
    for (const dv of Object.keys(merged.mq)) { for (const k of Object.keys(merged.mq[dv])) if (oldDay(k)) delete merged.mq[dv][k]; }
    for (const k of Object.keys(merged.mqb)) if (oldDay(k)) delete merged.mqb[k];
    // Serie: Tagesziel-Zeitstempel nur 60 Tage behalten
    const cut60 = cut + 2 - 60;
    for (const sec of ['gs', 'gu']) for (const k of Object.keys(merged[sec])) if (+k.split('_').pop() < cut60) delete merged[sec][k];
    const s = ss(merged);
    if (s.length > MAX) return J({ error: 'too large' }, 413);
    // Nur bei Änderung speichern. Ist das Tageslimit erreicht, trotzdem antworten (limit: 1)
    if (s !== ss(old) && !await put(env, key, s)) return J({ data: merged, limit: 1 });
    return J({ data: merged });
  },
};
