/**
 * Podcasteca · Worker de Cloudflare (plan gratuito)
 *
 * Hace dos cosas que un navegador no puede hacer solo:
 *   1. /pi/*      Firma y reenvía las peticiones a Podcast Index. La clave y el secreto viven aquí,
 *                 como secretos del Worker, y nunca llegan al navegador.
 *   2. /cors?url= Lee feeds RSS, transcripciones y capítulos de servidores que no permiten CORS.
 *   3. /health    Comprobación rápida: {"ok":true,"pi":true|false}
 *
 * Variables (Settings → Variables and Secrets):
 *   PI_KEY, PI_SECRET   (secretos)  clave y secreto de https://api.podcastindex.org
 *   ALLOWED_ORIGIN      (opcional)  p. ej. https://tuusuario.github.io  → solo esa web puede usar el Worker.
 *                                   Si la dejas vacía, cualquiera que conozca la URL puede usarlo.
 */

const PI_BASE = 'https://api.podcastindex.org/api/1.0';
const USER_AGENT = 'Podcasteca/2.0';
const MAX_BYTES = 8 * 1024 * 1024;       // tope por respuesta en /cors
const MAX_REDIRECTS = 4;
const TIMEOUT_MS = 12000;

// Solo estas rutas de Podcast Index (todas de lectura).
const PI_ALLOWED = new Set([
  '/search/byterm', '/search/bytitle', '/search/music/byterm',
  '/podcasts/byfeedid', '/podcasts/byfeedurl', '/podcasts/byitunesid', '/podcasts/bytag',
  '/podcasts/trending', '/podcasts/dead',
  '/episodes/byfeedid', '/episodes/byfeedurl', '/episodes/byitunesid', '/episodes/byid',
  '/episodes/random', '/recent/episodes', '/recent/feeds', '/recent/newfeeds', '/categories/list'
]);

export default {
  async fetch(request, env, ctx) {
    const origin = request.headers.get('Origin') || '';
    const allowed = String(env.ALLOWED_ORIGIN || '').trim().replace(/\/+$/, '');
    const cors = corsHeaders(origin, allowed);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'Access-Control-Max-Age': '86400' } });
    if (request.method !== 'GET' && request.method !== 'HEAD') return reply({ error: 'method_not_allowed' }, 405, cors);
    if (allowed && origin && origin !== allowed) return reply({ error: 'origin_not_allowed' }, 403, cors);

    const url = new URL(request.url);
    try {
      if (url.pathname === '/health') return reply({ ok: true, pi: !!(env.PI_KEY && env.PI_SECRET), v: 2 }, 200, cors, 'no-store');
      if (url.pathname.startsWith('/pi/')) return await podcastIndex(url, env, ctx, cors);
      if (url.pathname === '/cors') return await proxy(url, ctx, cors);
      return reply({ error: 'not_found' }, 404, cors);
    } catch (e) {
      return reply({ error: 'upstream_error', detail: String((e && e.message) || e).slice(0, 160) }, 502, cors);
    }
  }
};

function corsHeaders(origin, allowed) {
  const h = { 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff', 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
  if (allowed) { if (origin === allowed) h['Access-Control-Allow-Origin'] = allowed; }
  else h['Access-Control-Allow-Origin'] = '*';
  return h;
}
function reply(obj, status, cors, cache) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache || 'no-store' } });
}

/* ---------- Podcast Index ---------- */
async function sha1hex(text) {
  const d = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(d)).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function podcastIndex(url, env, ctx, cors) {
  if (!env.PI_KEY || !env.PI_SECRET) return reply({ error: 'pi_not_configured' }, 503, cors);
  const path = url.pathname.slice(3);                       // quita "/pi"
  if (!PI_ALLOWED.has(path)) return reply({ error: 'path_not_allowed' }, 403, cors);

  const qs = new URLSearchParams();
  for (const [k, v] of url.searchParams) if (v !== '' && k.length < 32 && v.length < 300) qs.append(k, v);
  qs.sort();                                                 // misma URL → misma caché
  const target = `${PI_BASE}${path}${qs.toString() ? '?' + qs : ''}`;

  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const key = new Request('https://cache.podcasteca.invalid' + url.pathname + '?' + qs.toString());
  if (cache) { const hit = await cache.match(key); if (hit) return withHeaders(hit, cors, 'HIT'); }

  const date = Math.floor(Date.now() / 1000);
  const auth = await sha1hex(env.PI_KEY + env.PI_SECRET + date);
  const r = await fetchTimeout(target, { headers: { 'User-Agent': USER_AGENT, 'X-Auth-Date': String(date), 'X-Auth-Key': env.PI_KEY, 'Authorization': auth } });
  const body = await r.text();
  const ttl = r.ok ? (path.startsWith('/recent') || path === '/podcasts/trending' ? 300 : 900) : 0;
  const res = new Response(body, { status: r.status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': ttl ? `public, max-age=${ttl}` : 'no-store' } });
  if (cache && ttl) ctx.waitUntil(cache.put(key, res.clone()));
  return withHeaders(res, cors, 'MISS');
}
function withHeaders(res, cors, state) {
  const h = new Headers(res.headers);
  for (const [k, v] of Object.entries(cors)) h.set(k, v);
  h.set('X-Cache', state);
  return new Response(res.body, { status: res.status, headers: h });
}

/* ---------- Proxy CORS para feeds, capítulos y transcripciones ---------- */
function blockedHost(u) {
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return true;
  if (u.username || u.password) return true;
  if (u.port && u.port !== '80' && u.port !== '443') return true;
  const h = u.hostname.toLowerCase();
  if (!h || h === 'localhost' || h.endsWith('.localhost') || h.endsWith('.local') || h.endsWith('.internal') || h.endsWith('.lan') || h.endsWith('.home.arpa')) return true;
  if (h.includes(':') || h.startsWith('[')) return true;                                  // IPv6 literal
  const m = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (m) {
    const [a, b] = [+m[1], +m[2]];
    if (a === 10 || a === 127 || a === 0 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127)) return true;
    return false;
  }
  if (/^\d+$/.test(h) || /^0x/i.test(h)) return true;                                     // IP codificada
  return !h.includes('.');                                                                // nombres internos sin punto
}
async function fetchTimeout(target, init) {
  const c = new AbortController(), t = setTimeout(() => c.abort(), TIMEOUT_MS);
  try { return await fetch(target, { ...init, signal: c.signal }); } finally { clearTimeout(t); }
}
async function proxy(url, ctx, cors) {
  let target;
  try { target = new URL(url.searchParams.get('url') || ''); } catch (e) { return reply({ error: 'bad_url' }, 400, cors); }
  if (blockedHost(target)) return reply({ error: 'host_not_allowed' }, 403, cors);

  const cache = typeof caches !== 'undefined' ? caches.default : null;
  const key = new Request('https://cache.podcasteca.invalid/cors?u=' + encodeURIComponent(target.href));
  if (cache) { const hit = await cache.match(key); if (hit) return withHeaders(hit, cors, 'HIT'); }

  let r, cur = target;
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    r = await fetchTimeout(cur.href, { redirect: 'manual', headers: { 'User-Agent': USER_AGENT + ' (+feed reader)', 'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, application/json, text/vtt, text/plain, */*;q=0.5' } });
    if (r.status >= 300 && r.status < 400 && r.headers.get('Location')) {
      let next; try { next = new URL(r.headers.get('Location'), cur); } catch (e) { return reply({ error: 'bad_redirect' }, 502, cors); }
      if (blockedHost(next)) return reply({ error: 'redirect_not_allowed' }, 403, cors);
      cur = next; continue;
    }
    break;
  }
  if (r.status >= 300 && r.status < 400) return reply({ error: 'too_many_redirects' }, 502, cors);
  if (!r.ok) return reply({ error: 'upstream_status', status: r.status }, 502, cors);

  let ct = (r.headers.get('Content-Type') || 'text/plain').toLowerCase();
  if (/^(audio|video|image)\//.test(ct) || ct.includes('application/zip') || ct.includes('application/pdf')) return reply({ error: 'type_not_allowed' }, 415, cors);
  const len = +r.headers.get('Content-Length') || 0;
  if (len > MAX_BYTES) return reply({ error: 'too_large' }, 413, cors);
  if (ct.startsWith('text/html')) ct = 'text/plain; charset=utf-8';                       // nunca se sirve HTML activo

  let seen = 0;
  const limit = new TransformStream({
    transform(chunk, ctrl) { seen += chunk.byteLength; if (seen > MAX_BYTES) ctrl.error(new Error('too_large')); else ctrl.enqueue(chunk); }
  });
  const res = new Response(r.body.pipeThrough(limit), { status: 200, headers: { 'Content-Type': ct, 'Cache-Control': 'public, max-age=600' } });
  if (cache) ctx.waitUntil(cache.put(key, res.clone()).catch(() => {}));
  return withHeaders(res, cors, 'MISS');
}
