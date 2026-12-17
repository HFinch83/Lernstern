// Lernstern-Sync: speichert nur Sternezahlen (keine Namen, keine Fotos).
// Jeder Eintrag liegt unter dem SHA-256 des Familien-Codes. Alle Werte wachsen nur,
// deshalb genügt beim Abgleich "größter Wert gewinnt" (Max-Merge).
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

// Nur die erwartete Struktur durchlassen: e{gerät{fach:n}}, u{gerät{klasse:n}}, b{fach:n}, ub{klasse:n}
function clean(d) {
  const out = { e: {}, u: {}, b: {}, ub: {} };
  if (!d || typeof d !== 'object') return out;
  for (const sec of ['e', 'u']) {
    const s = d[sec];
    if (!s || typeof s !== 'object') continue;
    for (const dv of Object.keys(s).filter(x => K.test(x)).slice(0, 20)) {
      const src = s[dv], o = {};
      if (src && typeof src === 'object') for (const k of Object.keys(src).filter(x => K.test(x)).slice(0, 60)) o[k] = num(src[k]);
      out[sec][dv] = o;
    }
  }
  for (const sec of ['b', 'ub']) {
    const s = d[sec];
    if (s && typeof s === 'object') for (const k of Object.keys(s).filter(x => K.test(x)).slice(0, 60)) out[sec][k] = num(s[k]);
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

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    const url = new URL(req.url);
    if (req.method !== 'POST' || url.pathname !== '/sync') return J({ error: 'not found' }, 404);
    const txt = await req.text();
    if (txt.length > MAX) return J({ error: 'too large' }, 413);
    let body;
    try { body = JSON.parse(txt); } catch { return J({ error: 'bad json' }, 400); }
    if (!body || !/^[a-f0-9]{64}$/.test(body.id || '')) return J({ error: 'bad id' }, 400);
    const key = 'f:' + body.id;
    const old = clean(await env.KV.get(key, 'json'));
    const merged = mx(old, clean(body.data));
    const s = ss(merged);
    if (s.length > MAX) return J({ error: 'too large' }, 413);
    if (s !== ss(old)) await env.KV.put(key, s);   // KV nur bei Änderung beschreiben
    return J({ data: merged });
  },
};
