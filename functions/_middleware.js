// Startseite: SEO/OG-Daten aus dem Admin einsetzen und Inhalte vorab mitliefern (kein Flackern).
// Fehler hier dürfen die Seite nie blockieren -> immer die Originalantwort zurückgeben.
import { getSite, getPublicPosts, ensureSeed } from './_lib/core.js';

// Bilder der Vorlage liegen auf z-cdn-media.chatglm.cn (China, Links laufen ab) -> lokale Kopien
const LOCAL_IMG = { '0d26cb5b': 'web-0d26cb5b', '0f0c31f3': 'web-0f0c31f3', '7ff9acfc': 'web-7ff9acfc', '8682f8b4': 'web-8682f8b4', '9e9e5d60': 'web-9e9e5d60', '10c5968e': 'tv-043' };
const localizeImages = html => html.replace(/https:\/\/z-cdn-media\.chatglm\.cn\/files\/([0-9a-f]{8})[^'"\s)]*/g, (m, h) => (LOCAL_IMG[h] ? `/assets/img/${LOCAL_IMG[h]}.webp` : m));

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export async function onRequest(ctx) {
  const res = await ctx.next();
  const url = new URL(ctx.request.url);
  if (ctx.request.method !== 'GET' || !(url.pathname === '/' || url.pathname === '/index.html')) return res;
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  try {
    await ensureSeed(ctx.env);
    const [site, posts] = await Promise.all([getSite(ctx.env), getPublicPosts(ctx.env)]);
    const abs = u => (u && u.startsWith('/') ? url.origin + u : u);
    const seo = site.seo || {};
    const data = JSON.stringify({ site, posts }).replace(/</g, '\\u003c');
    const setMeta = (sel, attr, val) => ({ element(e) { if (val) e.setAttribute(attr, val); } });
    const raw = await res.clone().text();
    const src = new Response(localizeImages(raw), res);
    const out = new HTMLRewriter()
      .on('title', { element(e) { if (seo.title) e.setInnerContent(seo.title); } })
      .on('meta[name="description"]', setMeta(0, 'content', seo.description))
      .on('meta[property="og:title"]', setMeta(0, 'content', seo.title))
      .on('meta[property="og:description"]', setMeta(0, 'content', seo.description))
      .on('meta[property="og:image"]', setMeta(0, 'content', abs(seo.ogImage)))
      .on('meta[property="og:url"]', setMeta(0, 'content', url.origin + '/'))
      .on('meta[name="twitter:image"]', setMeta(0, 'content', abs(seo.ogImage)))
      // Schriften lokal statt von Google laden (Datenschutz: keine IP-Übertragung an Google)
      .on('link[href^="https://fonts.googleapis.com/css"]', { element(e) { e.setAttribute('href', '/assets/fonts/fonts.css'); } })
      .on('link[rel="preconnect"][href*="fonts.g"]', { element(e) { e.remove(); } })
      .on('head', { element(e) { e.append(`<script>window.__TV_CONTENT=${data};</script>`, { html: true }); } })
      .transform(src);
    const h = new Headers(out.headers);
    h.set('cache-control', 'public, max-age=0, must-revalidate');
    return new Response(out.body, { status: out.status, headers: h });
  } catch {
    return res;
  }
}
