// Formulare der Webseite (Kontakt, Bestellung/Reservierung, Newsletter) -> D1
import { json, uid, now, clip } from '../_lib/core.js';

const KINDS = new Set(['contact', 'order', 'newsletter', 'notify']);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  if (b.website) return json({ ok: true }); // Honeypot: Bots füllen dieses Feld
  const kind = KINDS.has(b.kind) ? b.kind : 'contact';
  const email = clip(b.email, 200).trim();
  if (kind === 'newsletter' || kind === 'notify') { if (!EMAIL.test(email)) return json({ ok: false, error: 'email' }, 400); }
  else if (!clip(b.name, 120).trim() && !email && !clip(b.phone, 60).trim()) return json({ ok: false, error: 'empty' }, 400);
  if (email && !EMAIL.test(email)) return json({ ok: false, error: 'email' }, 400);

  const ip = request.headers.get('cf-connecting-ip') || '';
  try {
    const r = await env.DB.prepare('SELECT COUNT(*) AS n FROM messages WHERE ip = ? AND created_at > ?').bind(ip, now() - 600000).first();
    if (r && r.n >= 8) return json({ ok: false, error: 'rate' }, 429);
    await env.DB.prepare('INSERT INTO messages (id,kind,name,email,phone,subject,body,meta,ip,created_at) VALUES (?,?,?,?,?,?,?,?,?,?)')
      .bind(uid(), kind, clip(b.name, 120), email, clip(b.phone, 60), clip(b.subject, 200), clip(b.body, 4000), clip(JSON.stringify(b.meta || {}), 2000), ip, now()).run();
  } catch (e) {
    return json({ ok: false, error: 'db' }, 500);
  }
  return json({ ok: true });
}
