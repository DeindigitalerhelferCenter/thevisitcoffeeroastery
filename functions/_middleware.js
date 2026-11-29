// Startseite: SEO/OG-Daten aus dem Admin einsetzen und Inhalte vorab mitliefern (kein Flackern).
// Fehler hier dürfen die Seite nie blockieren -> immer die Originalantwort zurückgeben.
import { getSite, getPublicPosts, ensureSeed } from './_lib/core.js';
import { VARIANTS } from './_lib/variants.js';
import { SITE_CSS } from './_lib/assets.js';

// Bilder der Vorlage liegen auf z-cdn-media.chatglm.cn (China, Links laufen ab) -> lokale Kopien
const LOCAL_IMG = { '0d26cb5b': 'web-0d26cb5b', '0f0c31f3': 'web-0f0c31f3', '7ff9acfc': 'web-7ff9acfc', '8682f8b4': 'web-8682f8b4', '9e9e5d60': 'web-9e9e5d60', '10c5968e': 'tv-043' };
const localizeImages = html => html.replace(/https:\/\/z-cdn-media\.chatglm\.cn\/files\/([0-9a-f]{8})[^'"\s)]*/g, (m, h) => (LOCAL_IMG[h] ? `/assets/img/${LOCAL_IMG[h]}.webp` : m));

// Stockfotos (Unsplash) lokal; 3 Fotos der Vorlage sind bei Unsplash gelöscht (404) -> eigene Fotos
const STOCK = new Set(["1447933601403-0c6688de566e-800x1000", "1461023058943-07fcbe16d735-600x500", "1495474472287-4d71bcdd2085-600x400", "1495474472287-4d71bcdd2085-600x500", "1510591509098-f4fdc6d0ff04-600x400", "1510707577719-ae7c14805e3a-600x500", "1510812431401-41d2bd2722f3-800x500", "1515823064-d6e0c04616a7-600x500", "1524350876685-274059332603-600x400", "1534778101976-62847782c213-600x500", "1546069901-ba9599a7e63c-600x500", "1546069901-ba9599a7e63c-800x500", "1557006021-b85faa2bc5e2-600x500", "1565958011703-44f9829ba187-600x500", "1565958011703-44f9829ba187-800x500", "1572442388796-11668a67e53d-600x500", "1587734195503-904fca47e0e9-600x400", "1590301157890-4810ed352733-600x500", "1590301157890-4810ed352733-800x500"]);
const STOCK_MISSING = { '1514432324607-a09d9b4aefda': 'tv-027', '1555507036-ab1f4038024a': 'tv-012', '1585023945930-76aca99c8e8f': 'tv-017' };
const localizeStock = html => html.replace(/https:\/\/images\.unsplash\.com\/photo-([0-9a-f-]+)\?w=(\d+)&(?:amp;)?h=(\d+)[^'"\s)]*/g, (m, id, w, h) => {
  if (STOCK.has(`${id}-${w}x${h}`)) return `/assets/img/stock/us-${id}-${w}x${h}.webp`;
  return STOCK_MISSING[id] ? `/assets/img/${STOCK_MISSING[id]}.webp` : m;
});
// Bibliotheken lokal statt von CDNs (keine IP-Übertragung an Dritte)
const localizeLibs = html => html
  // Tailwind: fertig gebautes CSS (assets/css) statt Kompilieren im Browser; Platzhalter, damit tailwind.config={…} nicht abbricht
  .replace('<script src="https://cdn.tailwindcss.com"></script>', '<script>window.tailwind={};</script>')
  // Lucide: nur die ~35 genutzten Symbole (6 KB statt 500 KB)
  .replace('src="https://unpkg.com/lucide@latest"', 'src="/assets/vendor/lucide-subset.js"');

// Responsive Bilder: 640px-Variante für Handys
const srcset = u => { const w = VARIANTS[u]; if (!w) return ''; const i = u.lastIndexOf('/'); return `${u.slice(0, i)}/w640${u.slice(i)} 640w, ${u} ${w}w`; };

// Google: Strukturdaten für das Café (LocalBusiness)
const DAYS = { mo: 'Monday', di: 'Tuesday', mi: 'Wednesday', do: 'Thursday', fr: 'Friday', sa: 'Saturday', so: 'Sunday' };
const ORDER = ['mo', 'di', 'mi', 'do', 'fr', 'sa', 'so'];
function openingSpec(lines) {
  const out = [];
  for (const l of lines || []) {
    const tm = String(l.t || '').match(/(\d{1,2})[:.](\d{2})\s*[–-]\s*(\d{1,2})[:.](\d{2})/); if (!tm) continue;
    const ds = (String(l.d || '').toLowerCase().match(/\b(mo|di|mi|do|fr|sa|so)/g) || []);
    if (!ds.length) continue;
    let days = ds;
    if (ds.length === 2 && /[–-]/.test(l.d)) { const a = ORDER.indexOf(ds[0]), b = ORDER.indexOf(ds[1]); if (a >= 0 && b >= a) days = ORDER.slice(a, b + 1); }
    const p = (h, m) => `${String(h).padStart(2, '0')}:${m}`;
    out.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: days.map(d => DAYS[d]), opens: p(tm[1], tm[2]), closes: p(tm[3], tm[4]) });
  }
  return out;
}
function jsonLd(site, origin) {
  const C = site.contact || {};
  const ld = {
    '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: (site.brand || {}).name || 'The Visit Coffee Roastery',
    url: origin + '/', image: origin + ((site.seo || {}).ogImage || '/assets/og.jpg'), logo: origin + ((site.brand || {}).logo || '/assets/logo.webp'),
    email: C.email || undefined, telephone: C.phone || undefined,
    address: { '@type': 'PostalAddress', streetAddress: 'Hallesches Ufer 40', postalCode: '10963', addressLocality: 'Berlin', addressRegion: 'Berlin', addressCountry: 'DE' },
    hasMap: C.mapsUrl || undefined, servesCuisine: ['Specialty Coffee', 'Frühstück', 'Brunch'], acceptsReservations: true,
    openingHoursSpecification: openingSpec((site.hours || {}).lines),
    sameAs: (site.socials || []).map(s => s.url).filter(u => /^https?:/.test(u || '')),
  };
  return JSON.stringify(ld).replace(/</g, '\\u003c');
}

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
    const hero = ((site.images || {}).hero || []);
    let slideIdx = 0;
    const raw = await res.clone().text();
    const src = new Response(localizeLibs(localizeStock(localizeImages(raw))), res);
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
      .on('meta[name="viewport"]', { element(e) { e.setAttribute('content', 'width=device-width,initial-scale=1.0,viewport-fit=cover'); } })
      // Hero: erstes Bild sofort (hohe Priorität), die anderen erst nach dem Laden (cms.js)
      .on('#slider .slide img', { element(e) {
        const i = slideIdx++; const u = hero[i] || e.getAttribute('src');
        e.setAttribute('decoding', 'async'); e.setAttribute('sizes', '100vw');
        if (i === 0) { e.setAttribute('src', u); e.setAttribute('fetchpriority', 'high'); const ss = srcset(u); if (ss) e.setAttribute('srcset', ss); }
        else { e.removeAttribute('src'); e.setAttribute('data-tv-src', u); }
      } })
      .on('img[src^="/assets/img/"]', { element(e) {
        if (e.getAttribute('srcset')) return; const ss = srcset(e.getAttribute('src')); if (!ss) return;
        e.setAttribute('srcset', ss); if (!e.getAttribute('sizes')) e.setAttribute('sizes', '(max-width: 1024px) 100vw, 50vw');
      } })
      .on('head', { element(e) {
        const h0 = hero[0]; const ss0 = h0 && srcset(h0);
        e.append([
          h0 ? `<link rel="preload" as="image" href="${esc(h0)}"${ss0 ? ` imagesrcset="${esc(ss0)}" imagesizes="100vw"` : ''} fetchpriority="high">` : '',
          `<link rel="stylesheet" href="${SITE_CSS}">`,
          '<link rel="manifest" href="/manifest-de.webmanifest" id="tv-manifest">',
          '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes">',
          '<meta name="apple-mobile-web-app-title" content="The Visit"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
          ...['de', 'tr', 'en', 'fr'].map(l => `<link rel="alternate" hreflang="${l}" href="${url.origin}/?lang=${l}">`),
          `<link rel="alternate" hreflang="x-default" href="${url.origin}/">`,
          `<link rel="canonical" href="${url.origin}/">`,
          `<script type="application/ld+json">${jsonLd(site, url.origin)}</script>`,
          `<script>window.__TV_CONTENT=${data};window.__TV_VARIANTS=${JSON.stringify(VARIANTS)};</script>`,
        ].join(''), { html: true });
      } })
      .transform(src);
    const h = new Headers(out.headers);
    h.set('cache-control', 'public, max-age=0, must-revalidate');
    return new Response(out.body, { status: out.status, headers: h });
  } catch {
    return res;
  }
}
