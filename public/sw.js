/* The Visit Coffee Roastery – Service Worker (App-Installation + Offline-Grundfunktion)
   - Seite: zuerst Netz, bei Offline die zuletzt gespeicherte Version
   - Bilder/Schriften/Skripte: aus dem Speicher, im Hintergrund aktualisiert
   - Admin, API und hochgeladene Medien werden NIE zwischengespeichert */
const VERSION = 'tv-2026-11-29-1';
const CORE = ['/', '/cms.js', '/cms.css', '/assets/logo.webp', '/assets/pwa/icon-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (/^\/(admin|api|media)(\/|$)/.test(url.pathname)) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { const cp = res.clone(); caches.open(VERSION).then(c => c.put('/', cp)); return res; })
      .catch(() => caches.match('/').then(r => r || new Response('Offline', { status: 503 }))));
    return;
  }
  // cms.js / cms.css: immer zuerst Netz (Änderungen kommen sofort an), offline aus dem Speicher
  if (/^\/cms\.(js|css)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return res; }).catch(() => caches.match(req)));
    return;
  }
  if (url.pathname.startsWith('/assets/')) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(res => { if (res.ok && res.status === 200) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    }));
  }
});
