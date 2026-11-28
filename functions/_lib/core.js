// Ortak yardımcılar: JSON yanıt, kimlik doğrulama (HMAC token), ayarlar
import { DEFAULT_SITE, DEFAULT_POSTS } from './defaults.js';

export const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

export const now = () => Date.now();
export const uid = () => crypto.randomUUID().replace(/-/g, '').slice(0, 16);

const enc = new TextEncoder();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64uStr = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64uStr = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/'))));

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}

function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export function adminConfigured(env) {
  return typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD.length >= 8;
}

export async function checkPassword(env, pw) {
  if (!adminConfigured(env)) return false;
  // Längen-unabhängiger Vergleich über HMAC
  const a = await hmac('pw-check', String(pw || ''));
  const b = await hmac('pw-check', env.ADMIN_PASSWORD);
  return safeEqual(a, b);
}

export async function makeToken(env, days = 14) {
  const payload = b64uStr(JSON.stringify({ exp: now() + days * 86400000 }));
  return payload + '.' + (await hmac(env.ADMIN_PASSWORD, payload));
}

export async function verifyRequest(request, env) {
  if (!adminConfigured(env)) return false;
  const h = request.headers.get('authorization') || '';
  const tok = h.startsWith('Bearer ') ? h.slice(7) : '';
  const [p, s] = tok.split('.');
  if (!p || !s) return false;
  if (!safeEqual(s, await hmac(env.ADMIN_PASSWORD, p))) return false;
  try { return JSON.parse(unb64uStr(p)).exp > now(); } catch { return false; }
}

// --- Einstellungen ---------------------------------------------------------
function deepMerge(base, over) {
  if (Array.isArray(base) || Array.isArray(over)) return over === undefined ? base : over;
  if (base && typeof base === 'object' && over && typeof over === 'object') {
    const out = { ...base };
    for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k]);
    return out;
  }
  return over === undefined ? base : over;
}

export async function getSite(env) {
  let saved = {};
  try {
    const row = await env.DB.prepare('SELECT value FROM settings WHERE key = ?').bind('site').first();
    if (row) saved = JSON.parse(row.value);
  } catch { /* Tabelle fehlt -> Standardwerte */ }
  return deepMerge(DEFAULT_SITE, saved);
}

export async function saveSite(env, site) {
  await env.DB.prepare('INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at')
    .bind('site', JSON.stringify(site), now()).run();
}

// Beim ersten Aufruf Standard-Beiträge anlegen (nur einmal, gelöschte kommen nicht zurück)
export async function ensureSeed(env) {
  try {
    const done = await env.DB.prepare('SELECT value FROM settings WHERE key = ?').bind('seeded').first();
    if (done) return;
    const t = now();
    const stmts = DEFAULT_POSTS.map((p, i) => env.DB.prepare(
      'INSERT OR IGNORE INTO posts (id,title,body,image,video,link_url,link_label,event_date,active,pinned,sort,show_from,show_until,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
    ).bind(p.id, p.title, p.body || '', p.image || '', p.video || '', p.link_url || '', p.link_label || '', p.event_date || '', 1, p.pinned ? 1 : 0, i, p.show_from || '', p.show_until || '', t, t));
    stmts.push(env.DB.prepare('INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)').bind('seeded', '1', t));
    await env.DB.batch(stmts);
  } catch { /* DB noch nicht bereit */ }
}

export function berlinToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date());
}

export async function getPublicPosts(env) {
  try {
    const today = berlinToday();
    const { results } = await env.DB.prepare('SELECT id,title,body,image,video,link_url,link_label,event_date,pinned,show_from,show_until FROM posts WHERE active = 1 ORDER BY pinned DESC, sort ASC, created_at DESC LIMIT 60').all();
    return results.filter(p => (!p.show_from || p.show_from <= today) && (!p.show_until || p.show_until >= today));
  } catch { return DEFAULT_POSTS; }
}

export function clip(s, n) { return String(s ?? '').slice(0, n); }
