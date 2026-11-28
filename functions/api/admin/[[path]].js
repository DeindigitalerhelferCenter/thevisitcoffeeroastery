// Admin-API: Login, Einstellungen, Beiträge, Medien (R2), Nachrichten, Sicherungen
import { json, uid, now, clip, checkPassword, makeToken, verifyRequest, adminConfigured, getSite, saveSite, ensureSeed } from '../../_lib/core.js';
import { DEFAULT_SITE } from '../../_lib/defaults.js';

const MAX_UPLOAD = 95 * 1024 * 1024;
const POST_FIELDS = ['title', 'body', 'image', 'video', 'link_url', 'link_label', 'event_date', 'active', 'pinned', 'sort', 'show_from', 'show_until'];

async function backupSnapshot(env, label) {
  const site = await env.DB.prepare('SELECT value FROM settings WHERE key = ?').bind('site').first();
  const { results: posts } = await env.DB.prepare('SELECT * FROM posts').all();
  await env.DB.prepare('INSERT INTO backups (id,label,data,created_at) VALUES (?,?,?,?)')
    .bind(uid(), clip(label, 80), JSON.stringify({ site: site ? JSON.parse(site.value) : null, posts }), now()).run();
  // nur die letzten 40 Sicherungen behalten
  await env.DB.prepare('DELETE FROM backups WHERE id NOT IN (SELECT id FROM backups ORDER BY created_at DESC LIMIT 40)').run();
}

function postValues(b, old = {}) {
  const v = {};
  for (const f of POST_FIELDS) v[f] = b[f] !== undefined ? b[f] : old[f];
  return {
    title: clip(v.title || 'Ohne Titel', 200), body: clip(v.body, 5000), image: clip(v.image, 500), video: clip(v.video, 500),
    link_url: clip(v.link_url, 800), link_label: clip(v.link_label, 80), event_date: clip(v.event_date, 120),
    active: v.active === undefined ? 1 : (v.active ? 1 : 0), pinned: v.pinned ? 1 : 0, sort: Number(v.sort) || 0,
    show_from: clip(v.show_from, 10), show_until: clip(v.show_until, 10),
  };
}

export async function onRequest({ request, env, params }) {
  const parts = Array.isArray(params.path) ? params.path : (params.path ? [params.path] : []);
  const [res, id, sub] = parts;
  const m = request.method;

  if (res === 'status') return json({ configured: adminConfigured(env), db: !!env.DB, media: !!env.MEDIA });

  if (res === 'login' && m === 'POST') {
    if (!adminConfigured(env)) return json({ ok: false, error: 'ADMIN_PASSWORD fehlt' }, 503);
    const b = await request.json().catch(() => ({}));
    await new Promise(r => setTimeout(r, 400)); // Brute-Force bremsen
    if (!(await checkPassword(env, b.password))) return json({ ok: false, error: 'Falsches Passwort' }, 401);
    return json({ ok: true, token: await makeToken(env) });
  }

  if (!(await verifyRequest(request, env))) return json({ ok: false, error: 'unauthorized' }, 401);
  await ensureSeed(env);

  try {
    // ---- Einstellungen
    if (res === 'site') {
      if (m === 'GET') return json({ site: await getSite(env), defaults: DEFAULT_SITE });
      if (m === 'PUT') {
        const b = await request.json();
        if (!b || typeof b.site !== 'object') return json({ ok: false, error: 'site fehlt' }, 400);
        await backupSnapshot(env, 'Automatisch vor Speichern');
        await saveSite(env, b.site);
        return json({ ok: true });
      }
    }

    // ---- Beiträge
    if (res === 'posts') {
      if (m === 'GET' && !id) {
        const { results } = await env.DB.prepare('SELECT * FROM posts ORDER BY pinned DESC, sort ASC, created_at DESC').all();
        return json({ posts: results });
      }
      if (m === 'POST' && !id) {
        const v = postValues(await request.json());
        const pid = uid(), t = now();
        await env.DB.prepare('INSERT INTO posts (id,title,body,image,video,link_url,link_label,event_date,active,pinned,sort,show_from,show_until,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
          .bind(pid, v.title, v.body, v.image, v.video, v.link_url, v.link_label, v.event_date, v.active, v.pinned, v.sort, v.show_from, v.show_until, t, t).run();
        return json({ ok: true, id: pid });
      }
      if (m === 'PUT' && id) {
        const old = await env.DB.prepare('SELECT * FROM posts WHERE id = ?').bind(id).first();
        if (!old) return json({ ok: false, error: 'not_found' }, 404);
        const v = postValues(await request.json(), old);
        await env.DB.prepare('UPDATE posts SET title=?,body=?,image=?,video=?,link_url=?,link_label=?,event_date=?,active=?,pinned=?,sort=?,show_from=?,show_until=?,updated_at=? WHERE id=?')
          .bind(v.title, v.body, v.image, v.video, v.link_url, v.link_label, v.event_date, v.active, v.pinned, v.sort, v.show_from, v.show_until, now(), id).run();
        return json({ ok: true });
      }
      if (m === 'DELETE' && id) {
        await backupSnapshot(env, 'Automatisch vor Löschen eines Beitrags');
        await env.DB.prepare('DELETE FROM posts WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }
    }

    // ---- Medien (R2)
    if (res === 'media') {
      if (m === 'GET') {
        const { results } = await env.DB.prepare('SELECT * FROM media ORDER BY created_at DESC LIMIT 1000').all();
        return json({ media: results.map(r => ({ ...r, url: '/media/' + r.r2_key })) });
      }
      if (m === 'POST') {
        const form = await request.formData();
        const file = form.get('file');
        if (!file || typeof file === 'string') return json({ ok: false, error: 'Keine Datei' }, 400);
        if (file.size > MAX_UPLOAD) return json({ ok: false, error: 'Datei zu groß (max. 95 MB)' }, 413);
        const mime = file.type || 'application/octet-stream';
        const kind = mime.startsWith('image/') ? 'image' : mime.startsWith('video/') ? 'video' : 'file';
        const safe = (file.name || 'datei').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(-80);
        const mid = uid();
        const key = `${kind}/${new Date().toISOString().slice(0, 10)}/${mid}-${safe}`;
        await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: mime } });
        await env.DB.prepare('INSERT INTO media (id,r2_key,kind,name,mime,size,cat,created_at) VALUES (?,?,?,?,?,?,?,?)')
          .bind(mid, key, kind, clip(file.name, 200), mime, file.size, clip(form.get('cat') || 'upload', 40), now()).run();
        return json({ ok: true, id: mid, url: '/media/' + key, kind });
      }
      if (m === 'DELETE' && id) {
        const r = await env.DB.prepare('SELECT r2_key FROM media WHERE id = ?').bind(id).first();
        if (r) { await env.MEDIA.delete(r.r2_key); await env.DB.prepare('DELETE FROM media WHERE id = ?').bind(id).run(); }
        return json({ ok: true });
      }
    }

    // ---- Nachrichten
    if (res === 'messages') {
      if (m === 'GET') {
        const { results } = await env.DB.prepare('SELECT id,kind,name,email,phone,subject,body,meta,is_read,created_at FROM messages ORDER BY created_at DESC LIMIT 500').all();
        return json({ messages: results });
      }
      if (m === 'PUT' && id) { await env.DB.prepare('UPDATE messages SET is_read = 1 WHERE id = ?').bind(id).run(); return json({ ok: true }); }
      if (m === 'DELETE' && id) { await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run(); return json({ ok: true }); }
    }

    // ---- Sicherungen
    if (res === 'backups') {
      if (m === 'GET' && !id) {
        const { results } = await env.DB.prepare('SELECT id,label,created_at,length(data) AS size FROM backups ORDER BY created_at DESC').all();
        return json({ backups: results });
      }
      if (m === 'POST' && !id) { await backupSnapshot(env, (await request.json().catch(() => ({}))).label || 'Manuell'); return json({ ok: true }); }
      if (m === 'GET' && id) {
        const r = await env.DB.prepare('SELECT data FROM backups WHERE id = ?').bind(id).first();
        return r ? new Response(r.data, { headers: { 'content-type': 'application/json', 'content-disposition': `attachment; filename="thevisit-backup-${id}.json"` } }) : json({ ok: false }, 404);
      }
      if (m === 'POST' && id && sub === 'restore') {
        const r = await env.DB.prepare('SELECT data FROM backups WHERE id = ?').bind(id).first();
        if (!r) return json({ ok: false, error: 'not_found' }, 404);
        await restore(env, JSON.parse(r.data));
        return json({ ok: true });
      }
    }

    if (res === 'export' && m === 'GET') {
      const site = await getSite(env);
      const { results: posts } = await env.DB.prepare('SELECT * FROM posts').all();
      const { results: media } = await env.DB.prepare('SELECT * FROM media').all();
      return new Response(JSON.stringify({ exported_at: new Date().toISOString(), site, posts, media }, null, 1), {
        headers: { 'content-type': 'application/json', 'content-disposition': 'attachment; filename="thevisit-export.json"' },
      });
    }
    if (res === 'import' && m === 'POST') {
      const data = await request.json();
      await restore(env, data);
      return json({ ok: true });
    }
  } catch (e) {
    return json({ ok: false, error: String(e && e.message || e) }, 500);
  }
  return json({ ok: false, error: 'not_found' }, 404);
}

async function restore(env, data) {
  await backupSnapshot(env, 'Automatisch vor Wiederherstellung');
  if (data.site) await saveSite(env, data.site);
  if (Array.isArray(data.posts)) {
    const t = now();
    const stmts = [env.DB.prepare('DELETE FROM posts')];
    for (const p of data.posts) {
      const v = postValues(p);
      stmts.push(env.DB.prepare('INSERT INTO posts (id,title,body,image,video,link_url,link_label,event_date,active,pinned,sort,show_from,show_until,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        .bind(p.id || uid(), v.title, v.body, v.image, v.video, v.link_url, v.link_label, v.event_date, v.active, v.pinned, v.sort, v.show_from, v.show_until, p.created_at || t, t));
    }
    await env.DB.batch(stmts);
  }
}
