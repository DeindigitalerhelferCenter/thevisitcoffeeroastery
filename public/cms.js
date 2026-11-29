/* The Visit Coffee Roastery – CMS-Erweiterung
   Ergänzt die Original-Seite (index.html bleibt unverändert lauffähig):
   Logo, eigene Bilder, echte Links, Social Media, Videos, Beiträge, Galerie,
   Öffnungszeiten, Karte, Rechtstexte und funktionierende Formulare. */
(function () {
  'use strict';
  const FALLBACK_IMG = '/assets/img/tv-027.webp';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  const lang = () => (typeof cL !== 'undefined' ? cL : 'de');

  // ---------- Übersetzungen für neue Elemente ----------
  const L = {
    de: { news: 'Aktuelles', gallery: 'Galerie', videos: 'Videos', follow: 'Folgt uns', hours: 'Öffnungszeiten', route: 'Route planen', share: 'Teilen', copy: 'Link kopiert', loadVideo: 'Video laden', extNote: 'Beim Laden werden Daten an den Anbieter übertragen.', map: 'Karte laden', reserve: 'Reservierung', sent: 'Danke! Ihre Nachricht ist angekommen.', err: 'Senden fehlgeschlagen – bitte per E-Mail schreiben.', more: 'Mehr', close: 'Schließen', openNow: 'Öffnungszeiten & Route', insta: 'Instagram', reviews: 'Bewertungen', rvBtn: 'Bewertungen auf Google lesen', rvD: 'Was Gäste über uns sagen, lesen Sie direkt auf Google.' },
    tr: { news: 'Güncel', gallery: 'Galeri', videos: 'Videolar', follow: 'Bizi takip edin', hours: 'Çalışma saatleri', route: 'Yol tarifi', share: 'Paylaş', copy: 'Link kopyalandı', loadVideo: 'Videoyu yükle', extNote: 'Yüklenince veriler sağlayıcıya iletilir.', map: 'Haritayı yükle', reserve: 'Rezervasyon', sent: 'Teşekkürler! Mesajınız ulaştı.', err: 'Gönderilemedi – lütfen e-posta ile yazın.', more: 'Daha fazla', close: 'Kapat', openNow: 'Saatler & yol tarifi', insta: 'Instagram', reviews: 'Değerlendirme', rvBtn: 'Google yorumlarını oku', rvD: 'Misafirlerimizin yorumlarını doğrudan Google’da okuyun.' },
    en: { news: 'News & Events', gallery: 'Gallery', videos: 'Videos', follow: 'Follow us', hours: 'Opening hours', route: 'Directions', share: 'Share', copy: 'Link copied', loadVideo: 'Load video', extNote: 'Loading sends data to the provider.', map: 'Load map', reserve: 'Reservations', sent: 'Thank you! Your message has arrived.', err: 'Sending failed – please write us an e-mail.', more: 'More', close: 'Close', openNow: 'Hours & directions', insta: 'Instagram', reviews: 'reviews', rvBtn: 'Read reviews on Google', rvD: 'Read what guests say about us directly on Google.' },
    fr: { news: 'Actualités', gallery: 'Galerie', videos: 'Vidéos', follow: 'Suivez-nous', hours: 'Horaires', route: 'Itinéraire', share: 'Partager', copy: 'Lien copié', loadVideo: 'Charger la vidéo', extNote: 'Le chargement transmet des données au fournisseur.', map: 'Charger la carte', reserve: 'Réservation', sent: 'Merci ! Votre message est bien arrivé.', err: 'Échec de l’envoi – écrivez-nous par e-mail.', more: 'Plus', close: 'Fermer', openNow: 'Horaires & itinéraire', insta: 'Instagram', reviews: 'avis', rvBtn: 'Lire les avis sur Google', rvD: 'Lisez les avis de nos clients directement sur Google.' },
  };
  const t = k => (L[lang()] || L.de)[k] || L.de[k] || k;
  // Ergänzungen 2026-11-29 (App-Installation, Aktionsleiste, Bewertungen, Bestellung …)
  const L2 = {
    de: { docTitle: 'The Visit Coffee Roastery | Specialty Coffee in Berlin-Kreuzberg', docDesc: 'Handgerösteter Specialty Coffee, Frühstück, Mittag & Weinbar in der Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg.',
      instTitle: 'App installieren', instText: 'Holen Sie sich The Visit als App auf Ihr Gerät – schneller Zugriff auf Speisekarte, Events und Öffnungszeiten.', instBtn: 'Installieren', instLater: 'Später',
      iosText: 'Tippen Sie unten auf {share} „Teilen“ und dann auf „Zum Home-Bildschirm“.', macText: 'Wählen Sie in Safari „Ablage“ → „Zum Dock hinzufügen“.', ok: 'Verstanden', installed: 'Danke! Die App wurde installiert.', instLink: 'App installieren',
      barMenu: 'Speisekarte', barRoute: 'Route', barReserve: 'Reservieren', rvCount: 'Google-Bewertungen', rvSub: 'Durchschnitt aller Bewertungen auf Google',
      moreGal: 'Mehr Fotos anzeigen', address: 'Adresse', visitTitle: 'Besuchen Sie uns', pickup: 'Abholzeit', pickNow: 'So schnell wie möglich', pick15: 'In 15 Minuten', pick30: 'In 30 Minuten', pick60: 'In 1 Stunde', pickOther: 'Andere Zeit (bitte in Anmerkung)', payNote: 'Bezahlung bei Abholung im Café. Wir bestätigen Ihre Bestellung.', prev: 'Zurück', next: 'Weiter', toTop: 'Nach oben', menuBtn: 'Menü', theme: 'Hell / Dunkel' },
    tr: { docTitle: 'The Visit Coffee Roastery | Berlin-Kreuzberg’de specialty kahve', docDesc: 'Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg’de el yapımı kavrulmuş specialty kahve, kahvaltı, öğle yemeği ve şarap bar.',
      instTitle: 'Uygulamayı yükle', instText: 'The Visit’i uygulama olarak cihazınıza ekleyin – menü, etkinlikler ve çalışma saatlerine hızlı erişim.', instBtn: 'Yükle', instLater: 'Sonra',
      iosText: 'Aşağıdaki {share} „Paylaş“ simgesine, sonra „Ana Ekrana Ekle“ye dokunun.', macText: 'Safari’de „Dosya“ → „Dock’a Ekle“yi seçin.', ok: 'Anladım', installed: 'Teşekkürler! Uygulama yüklendi.', instLink: 'Uygulamayı yükle',
      barMenu: 'Menü', barRoute: 'Yol tarifi', barReserve: 'Rezervasyon', rvCount: 'Google yorumu', rvSub: 'Google’daki tüm yorumların ortalaması',
      moreGal: 'Daha fazla fotoğraf', address: 'Adres', visitTitle: 'Bizi ziyaret edin', pickup: 'Teslim alma saati', pickNow: 'Mümkün olan en kısa sürede', pick15: '15 dakika içinde', pick30: '30 dakika içinde', pick60: '1 saat içinde', pickOther: 'Başka saat (lütfen nota yazın)', payNote: 'Ödeme kafede teslim alırken yapılır. Siparişinizi onaylayacağız.', prev: 'Geri', next: 'İleri', toTop: 'Yukarı', menuBtn: 'Menü', theme: 'Açık / Koyu' },
    en: { docTitle: 'The Visit Coffee Roastery | Specialty coffee in Berlin-Kreuzberg', docDesc: 'Hand-roasted specialty coffee, breakfast, lunch & wine bar at Die Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg.',
      instTitle: 'Install the app', instText: 'Add The Visit to your device as an app – quick access to menu, events and opening hours.', instBtn: 'Install', instLater: 'Later',
      iosText: 'Tap {share} “Share” below, then “Add to Home Screen”.', macText: 'In Safari choose “File” → “Add to Dock”.', ok: 'Got it', installed: 'Thank you! The app has been installed.', instLink: 'Install app',
      barMenu: 'Menu', barRoute: 'Directions', barReserve: 'Reserve', rvCount: 'Google reviews', rvSub: 'Average of all reviews on Google',
      moreGal: 'Show more photos', address: 'Address', visitTitle: 'Visit us', pickup: 'Pick-up time', pickNow: 'As soon as possible', pick15: 'In 15 minutes', pick30: 'In 30 minutes', pick60: 'In 1 hour', pickOther: 'Other time (please add a note)', payNote: 'Payment on pick-up at the café. We will confirm your order.', prev: 'Previous', next: 'Next', toTop: 'Back to top', menuBtn: 'Menu', theme: 'Light / dark' },
    fr: { docTitle: 'The Visit Coffee Roastery | Café de spécialité à Berlin-Kreuzberg', docDesc: 'Café de spécialité torréfié à la main, petit-déjeuner, déjeuner et bar à vin à Die Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg.',
      instTitle: 'Installer l’application', instText: 'Ajoutez The Visit à votre appareil – accès rapide à la carte, aux événements et aux horaires.', instBtn: 'Installer', instLater: 'Plus tard',
      iosText: 'Touchez {share} « Partager » en bas, puis « Sur l’écran d’accueil ».', macText: 'Dans Safari, choisissez « Fichier » → « Ajouter au Dock ».', ok: 'Compris', installed: 'Merci ! L’application est installée.', instLink: 'Installer l’app',
      barMenu: 'Carte', barRoute: 'Itinéraire', barReserve: 'Réserver', rvCount: 'avis Google', rvSub: 'Moyenne de tous les avis sur Google',
      moreGal: 'Plus de photos', address: 'Adresse', visitTitle: 'Rendez-nous visite', pickup: 'Heure de retrait', pickNow: 'Dès que possible', pick15: 'Dans 15 minutes', pick30: 'Dans 30 minutes', pick60: 'Dans 1 heure', pickOther: 'Autre heure (merci de préciser)', payNote: 'Paiement au retrait au café. Nous confirmerons votre commande.', prev: 'Précédent', next: 'Suivant', toTop: 'Haut de page', menuBtn: 'Menu', theme: 'Clair / sombre' },
  };
  Object.keys(L2).forEach(k => Object.assign(L[k], L2[k]));
  const LANGS = ['de', 'tr', 'en', 'fr'];

  // Responsive Bilder (640px-Variante fürs Handy, siehe functions/_lib/variants.js)
  const srcsetFor = u => { const V = window.__TV_VARIANTS || {}; const p = String(u || '').split('?')[0]; const w = V[p]; if (!w) return ''; const i = p.lastIndexOf('/'); return `${p.slice(0, i)}/w640${p.slice(i)} 640w, ${p} ${w}w`; };
  function enhanceImgs(root) {
    $$('img', root || document).forEach(im => {
      if (im.srcset || im.hasAttribute('data-tv-src') || im.closest('#slider')) return;
      const ss = srcsetFor(im.getAttribute('src')); if (!ss) return;
      im.sizes = im.closest('#mGrid') ? '(max-width:639px) 50vw, (max-width:1023px) 33vw, 400px'
        : im.closest('.tv-gal') ? '(max-width:639px) 50vw, (max-width:1023px) 33vw, 25vw'
        : im.closest('#aktuelles') ? '(max-width:639px) 100vw, (max-width:1023px) 50vw, 33vw' : '(max-width:1024px) 100vw, 50vw';
      im.srcset = ss; if (!im.getAttribute('loading')) im.loading = 'lazy'; im.decoding = 'async';
    });
  }

  // ---------- Marken-Icons (lucide@latest enthält sie nicht mehr) ----------
  const ICONS = {
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path d="M16 3c.4 2.6 2 4.2 4.5 4.4v3.3c-1.7 0-3.2-.5-4.5-1.4v6.2A5.9 5.9 0 1 1 10 9.6v3.4a2.6 2.6 0 1 0 2.6 2.6V3z"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    whatsapp: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2z" fill="currentColor"/>',
    google: '<path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z" fill="currentColor"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  };
  const svg = (name, cls = 'w-4 h-4') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.web}</svg>`;

  function fixBrandIcons() {
    $$('i[data-lucide="instagram"], i[data-lucide="facebook"]').forEach(i => {
      const span = document.createElement('span');
      span.className = 'tv-ico inline-flex';
      span.innerHTML = svg(i.getAttribute('data-lucide'), i.getAttribute('class') || 'w-4 h-4');
      i.replaceWith(span);
    });
  }

  // ---------- Defekte Bilder automatisch ersetzen ----------
  function imgFallback(img) {
    if (img.dataset.tvfb) return;
    img.dataset.tvfb = '1';
    img.src = (window.__TV_SITE && window.__TV_SITE.images && window.__TV_SITE.images.fallback) || FALLBACK_IMG;
  }
  document.addEventListener('error', e => { if (e.target && e.target.tagName === 'IMG') imgFallback(e.target); }, true);
  const sweepBroken = () => $$('img').forEach(i => { if (i.complete && i.naturalWidth === 0 && i.src) imgFallback(i); });

  // ---------- Hilfen ----------
  function toast(msg) { if (typeof showT === 'function') showT(msg); }
  function observe(el) { try { if (typeof obs !== 'undefined') $$('.rv', el).concat(el.classList.contains('rv') ? [el] : []).forEach(x => obs.observe(x)); } catch (_) { } }
  function socialUrl(site, type) { const s = (site.socials || []).find(x => x.type === type && x.url); return s ? s.url : ''; }
  function sectionHead(num, label, title) {
    return `<div class="rv flex items-center gap-4 mb-6"><span class="text-[10px] tracking-[.3em] uppercase text-gd font-bold">${num}</span><div class="w-10 h-[1px] bg-gd/35"></div><span class="text-[10px] tracking-[.3em] uppercase text-br-l dark:text-dk-mt font-medium" data-tvl="${label}">${esc(t(label))}</span></div>
<h2 class="rv font-display text-3xl md:text-[2.8rem] font-bold text-br dark:text-cr leading-[1.08] tracking-tight mb-12">${title}</h2>`;
  }
  function fancyTitle(s) { const w = String(s || '').trim().split(' '); if (w.length < 2) return `<span class="text-gd italic">${esc(s)}</span>`; const last = w.pop(); return `${esc(w.join(' '))} <span class="text-gd italic">${esc(last)}</span>`; }

  // ---------- Video-Einbettung ----------
  function videoInfo(url) {
    url = String(url || '').trim();
    let m;
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{6,})/))) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, name: 'YouTube' };
    if ((m = url.match(/instagram\.com\/(?:[\w.]+\/)?(p|reel|reels|tv)\/([\w-]+)/))) return { kind: 'instagram', src: `https://www.instagram.com/${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}/embed`, name: 'Instagram', vertical: true };
    if ((m = url.match(/tiktok\.com\/.*video\/(\d+)/))) return { kind: 'tiktok', src: `https://www.tiktok.com/embed/v2/${m[1]}`, name: 'TikTok', vertical: true };
    if ((m = url.match(/vimeo\.com\/(\d+)/))) return { kind: 'vimeo', src: `https://player.vimeo.com/video/${m[1]}?autoplay=1`, name: 'Vimeo' };
    if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(url) || url.startsWith('/media/video/')) return { kind: 'file', src: url };
    if ((m = url.match(/facebook\.com\/.+\/videos\/|fb\.watch\//))) return { kind: 'facebook', src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`, name: 'Facebook' };
    return url ? { kind: 'link', src: url } : null;
  }
  function videoHTML(url, poster) {
    const v = videoInfo(url);
    if (!v) return '';
    if (v.kind === 'file') return `<video class="w-full h-full object-cover bg-black" src="${esc(v.src)}" ${poster ? `poster="${esc(poster)}"` : ''} controls playsinline preload="metadata"></video>`;
    if (v.kind === 'link') return `<a href="${esc(v.src)}" target="_blank" rel="noopener" class="flex items-center justify-center w-full h-full bg-dk-cd text-gd gap-2">${svg('play', 'w-8 h-8')} Video</a>`;
    // Kein Vorschaubild vom Anbieter vor dem Klick (Datenschutz) -> eigenes Titelbild oder Platzhalter
    const bg = poster || FALLBACK_IMG;
    return `<button type="button" class="tv-vfacade group relative w-full h-full bg-dk-cd overflow-hidden" data-src="${esc(v.src)}" aria-label="${esc(t('loadVideo'))}">
${bg ? `<img src="${esc(bg)}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity" loading="lazy">` : ''}
<span class="relative z-10 flex flex-col items-center justify-center h-full gap-2 text-white px-4 text-center">${svg('play', 'w-14 h-14 text-gd drop-shadow')}<span class="text-xs font-semibold tracking-wider uppercase">${esc(t('loadVideo'))} · ${esc(v.name)}</span><span class="text-[10px] text-white/70">${esc(t('extNote'))}</span></span></button>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.tv-vfacade');
    if (!b) return;
    const f = document.createElement('iframe');
    f.src = b.dataset.src; f.className = 'w-full h-full'; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.loading = 'lazy'; f.style.border = '0';
    b.replaceWith(f);
  });

  // ---------- Lightbox ----------
  let lb;
  function openLightbox(src, caption) {
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'tv-lb';
      lb.innerHTML = `<button type="button" class="tv-lb-x" aria-label="Schließen">${svg('x', 'w-6 h-6')}</button><figure><img alt=""><figcaption></figcaption></figure>`;
      lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.tv-lb-x')) closeLb(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
      document.body.appendChild(lb);
    }
    $('img', lb).src = src; $('figcaption', lb).textContent = caption || '';
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
  }
  function closeLb() { if (lb) { lb.classList.remove('open'); document.body.style.overflow = ''; } }
  document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-tv-zoom]'); if (a) { e.preventDefault(); openLightbox(a.getAttribute('data-tv-zoom'), a.getAttribute('data-tv-cap')); } });

  // ---------- Teilen ----------
  async function share(title, url, text) {
    const full = url.startsWith('http') ? url : location.origin + url;
    if (navigator.share) { try { await navigator.share({ title, text, url: full }); return; } catch (_) { return; } }
    try { await navigator.clipboard.writeText(full); toast('🔗 ' + t('copy')); } catch (_) { window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + full), '_blank'); }
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-tv-share]');
    if (b) { e.preventDefault(); share(b.getAttribute('data-tv-title') || document.title, b.getAttribute('data-tv-share'), b.getAttribute('data-tv-text') || ''); }
  });

  // ---------- Rechtstexte (Modal) ----------
  let legalBox;
  function openLegal(title, html) {
    if (!legalBox) {
      legalBox = document.createElement('div');
      legalBox.className = 'tv-legal';
      legalBox.innerHTML = `<div class="tv-legal-card bg-cr dark:bg-dk-cd text-br dark:text-dk-tx"><div class="flex items-center justify-between mb-4"><h2 class="font-display text-2xl font-bold"></h2><button type="button" class="tv-legal-x w-10 h-10 rounded-full flex items-center justify-center hover:bg-gd/15" aria-label="Schließen">${svg('x', 'w-5 h-5')}</button></div><div class="tv-legal-body text-sm leading-relaxed"></div></div>`;
      legalBox.addEventListener('click', e => { if (e.target === legalBox || e.target.closest('.tv-legal-x')) { legalBox.classList.remove('open'); document.body.style.overflow = ''; } });
      document.body.appendChild(legalBox);
    }
    $('h2', legalBox).textContent = title;
    $('.tv-legal-body', legalBox).innerHTML = html || '<p>—</p>';
    legalBox.classList.add('open'); document.body.style.overflow = 'hidden';
  }

  // ======================= Anwenden =======================
  function apply(data) {
    const site = (data && data.site) || {};
    const posts = (data && data.posts) || [];
    window.__TV_SITE = site;
    const C = site.contact || {};
    const imgs = site.images || {};

    // Logo statt „V“
    if (site.brand && site.brand.logo) {
      $$('span.font-display').filter(s => s.textContent.trim() === 'V' && s.parentElement && /rounded-full/.test(s.parentElement.className)).forEach(s => {
        const box = s.parentElement;
        box.innerHTML = `<img src="${esc(site.brand.logo)}" alt="The Visit Coffee Roastery Logo" class="w-full h-full rounded-full object-cover">`;
        box.classList.add('overflow-hidden', 'tv-logo-box');
      });
    }

    // ChatGLM-Bilder der alten Seite -> lokale Kopien (Links laufen ab)
    const LOCAL = ['0d26cb5b', '0f0c31f3', '7ff9acfc', '8682f8b4', '9e9e5d60'];
    $$('img').forEach(im => { const m = (im.getAttribute('src') || '').match(/chatglm\.cn\/files\/([0-9a-f]{8})/); if (m && LOCAL.includes(m[1])) im.src = `/assets/img/web-${m[1]}.webp`; });

    // Slider-Bilder
    // Slide 1 setzt der Server (mit hoher Priorität); weitere Slides erst nach dem Laden der Seite -> schnellerer Start
    if (Array.isArray(imgs.hero)) $$('#slider .slide img').forEach((im, i) => {
      const u = imgs.hero[i]; if (!u) return;
      if (im.hasAttribute('data-tv-src') || i > 0) { im.setAttribute('data-tv-src', u); if (im.getAttribute('src') && i > 0) im.removeAttribute('src'); }
      else if (im.getAttribute('src') !== u) { im.src = u; im.removeAttribute('srcset'); }
      im.removeAttribute('data-tvfb');
    });
    const loadSlides = () => $$('#slider .slide img[data-tv-src]').forEach(im => { const u = im.getAttribute('data-tv-src'); im.removeAttribute('data-tv-src'); im.sizes = '100vw'; const ss = srcsetFor(u); if (ss) im.srcset = ss; im.src = u; });
    if (document.readyState === 'complete') setTimeout(loadSlides, 800); else window.addEventListener('load', () => setTimeout(loadSlides, 800), { once: true });
    // Über-uns-Bild
    if (imgs.about) { const a = $('#about img'); if (a) a.src = imgs.about; }
    // Prozess-Bilder (Schlüssel = alt-Text)
    if (imgs.process) $$('#process img').forEach(im => { const u = imgs.process[im.alt]; if (u) im.src = u; });

    // Speisekarte
    try {
      if (typeof MI !== 'undefined' && Array.isArray(MI)) {
        if (Array.isArray(site.menu) && site.menu.length) {
          const norm = site.menu.map(x => ({
            n: typeof x.n === 'object' ? x.n : { de: x.n || x.name || '' },
            d: typeof x.d === 'object' ? x.d : { de: x.d || x.desc || '' },
            pr: x.pr || x.price || '', c: x.c || x.cat || 'other', img: x.img || FALLBACK_IMG,
          }));
          MI.splice(0, MI.length, ...norm);
        } else if (site.menuImages) {
          MI.forEach(it => { const u = site.menuImages[it.n && it.n.de]; if (u) it.img = u; });
        }
        if (typeof renMenu === 'function') renMenu();
      }
    } catch (_) { }

    // Bewertungen
    if (Array.isArray(site.reviews) && site.reviews.length) {
      const g = $('#reviewGrid');
      if (g) g.innerHTML = site.reviews.map(r => {
        const n = Math.max(0, Math.min(5, Number(r.stars) || 5));
        const ini = String(r.name || '?').split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
        return `<div class="rv v bg-white/[.04] border border-white/8 rounded-2xl p-7"><div class="flex gap-1 mb-4 text-gd">${'★'.repeat(n)}<span class="text-white/25">${'★'.repeat(5 - n)}</span></div><p class="text-cr/80 text-sm italic font-light leading-relaxed mb-6">"${esc(r.text)}"</p><div class="flex items-center gap-3"><div class="w-10 h-10 rounded-full bg-gd/15 flex items-center justify-center"><span class="font-display text-gd text-sm font-bold">${esc(ini)}</span></div><div><div class="text-sm font-medium text-cr">${esc(r.name)}</div><div class="text-[10px] text-cr/40">${esc(r.source || '')}</div></div></div></div>`;
      }).join('');
    }

    else {
      // Keine echten Bewertungen hinterlegt -> Beispiel-Karten der Vorlage entfernen, Link zu Google zeigen
      const g = $('#reviewGrid');
      const r = site.rating || {};
      const btn = `<a href="${esc(r.url || C.mapsUrl || '#')}" target="_blank" rel="noopener" class="b3d glow inline-flex items-center gap-3 bg-gd text-dk-bg px-7 py-3.5 rounded-full text-[11px] tracking-[.12em] uppercase font-bold min-h-[48px]">${svg('google', 'w-5 h-5')}<span data-tvl="rvBtn">${esc(t('rvBtn'))}</span></a>`;
      // Kompakte Karte mit Google-Durchschnitt (Wert/Anzahl im Admin unter „Kontakt“ änderbar)
      const num = parseFloat(String(r.value || '').replace(',', '.'));
      const card = num ? `<div class="tv-rating-card"><div class="text-center"><div class="tv-rating-num">${esc(r.value)}</div><div class="tv-rating-stars" aria-hidden="true">${'★'.repeat(Math.round(num))}${'☆'.repeat(5 - Math.round(num))}</div></div><div class="text-left"><div class="text-cr font-semibold">${r.count ? esc(r.count) + ' ' : ''}<span data-tvl="rvCount">${esc(t('rvCount'))}</span></div><div class="text-cr/60 text-xs mt-1 mb-3" data-tvl="rvSub">${esc(t('rvSub'))}</div>${btn}</div></div>` : btn;
      if (g) g.outerHTML = `<div class="rv v text-center" id="reviewGrid">${card}</div>`;
      const d = $('[data-tr="rvD"]');
      if (d) { d.removeAttribute('data-tr'); d.setAttribute('data-tvl', 'rvD'); d.textContent = t('rvD'); d.classList.remove('mb-14'); d.classList.add('mb-8'); }
      const rs = $('#reviews'); if (rs) rs.classList.add('tv-rv-compact');
    }

    // Unbelegte Angaben der Vorlage entfernen (Zahlen, Firmendaten im Fließtext)
    const ap3 = $('[data-tr="aP3"]'); if (ap3) ap3.remove();
    const st = $('[data-tr="st1"]'); const stGrid = st && st.closest('.grid'); if (stGrid) stGrid.remove();
    $$('section .mq-t span').forEach(s => { if (/HRB/.test(s.textContent)) { const sep = s.nextElementSibling; if (sep && sep.textContent.trim() === '✦') sep.remove(); s.remove(); } });
    ['lSL', 'lRL', 'lGL'].forEach(k => { const e = $(`[data-tr="${k}"]`); const row = e && e.closest('.flex.items-start'); if (row) row.remove(); });
    const ls = $('[data-tr="lS"]'); const lsBox = ls && ls.closest('.inline-flex'); if (lsBox) lsBox.remove();

    // Standort-Bereich
    const loc = $('#location');
    if (loc) {
      if (imgs.location) { const li = $('img', loc); if (li) li.src = imgs.location; }
      const mapsUrl = C.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=Hallesches+Ufer+40+10963+Berlin';
      const rt = $('[data-tr="lRt"]', loc); const rtBtn = rt && rt.closest('button');
      if (rtBtn) rtBtn.onclick = () => window.open(mapsUrl, '_blank', 'noopener');
      const nb = $('[data-tr="lN"]', loc); const nbBtn = nb && nb.closest('button');
      if (nbBtn) {
        nbBtn.onclick = () => { const h = $('#oeffnungszeiten'); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        try { if (typeof TR !== 'undefined') Object.keys(TR).forEach(k => { TR[k].lN = (L[k] || L.de).openNow; }); nb.textContent = t('openNow'); } catch (_) { }
      }
      // Bewertungs-Badge
      const r = site.rating || {};
      $$('div', loc).forEach(d => {
        if (d.children.length === 0 && d.textContent.trim() === 'TripAdvisor' && r.source) { d.textContent = `${r.source}${r.count ? ' · ' + r.count + ' ' + t('reviews') : ''}`; d.setAttribute('data-tvl-rating', '1'); }
        if (d.children.length === 0 && /^4\.7\/5$/.test(d.textContent.trim()) && r.value) d.textContent = `${r.value}/5`;
        if (d.children.length === 0 && /08.22 Uhr/.test(d.textContent.trim()) && site.hours && site.hours.badge) d.textContent = site.hours.badge;
        if (d.children.length === 0 && d.textContent.trim() === '7 Tage' && site.hours && site.hours.badgeSub) d.textContent = site.hours.badgeSub;
      });
      const badge = $('[data-tvl-rating]', loc);
      if (badge && r.url) { const card = badge.closest('.absolute'); if (card && !card.dataset.tvLinked) { card.dataset.tvLinked = '1'; card.style.cursor = 'pointer'; card.addEventListener('click', () => window.open(r.url, '_blank', 'noopener')); } }
    }

    // Kontakt-Kacheln
    const cont = $('#contact');
    if (cont) {
      $$('.text-center', cont).forEach(tile => {
        const val = $(':scope > div.text-sm', tile); if (!val) return;
        const v = val.textContent.trim();
        const label = val.previousElementSibling;
        if (/XXX/.test(v) || tile.dataset.tvPhone) {
          if (C.phone) { val.innerHTML = `<a href="tel:${esc(C.phone.replace(/[^\d+]/g, ''))}" class="hover:text-gd">${esc(C.phone)}</a>`; tile.dataset.tvPhone = C.phone; }
          // Reservierungs-Mail = Kontakt-Mail -> nicht doppelt zeigen, stattdessen Adresse mit Route
          else if (C.reserveEmail && C.reserveEmail === C.email) { if (label) { label.textContent = t('address'); label.setAttribute('data-tvl', 'address'); label.removeAttribute('data-tr'); } val.innerHTML = `<a href="${esc(C.mapsUrl || '#')}" target="_blank" rel="noopener" class="hover:text-gd">Hallesches Ufer 40<br>10963 Berlin</a>`; tile.dataset.tvPhone = 'addr'; const ic = $('svg', tile); if (ic) ic.outerHTML = svg('google', ic.getAttribute('class') || 'w-4 h-4'); }
          else if (C.reserveEmail) { if (label) label.textContent = t('reserve'); val.innerHTML = `<a href="mailto:${esc(C.reserveEmail)}" class="hover:text-gd break-all">${esc(C.reserveEmail)}</a>`; tile.dataset.tvPhone = C.reserveEmail; }
        } else if (/@.+\./.test(v) && !v.startsWith('@')) {
          const em = C.email || v; val.innerHTML = `<a href="mailto:${esc(em)}" class="hover:text-gd break-all">${esc(em)}</a>`;
        } else if (v.startsWith('@')) {
          const ig = (site.socials || []).find(s => s.type === 'instagram' && s.url);
          if (ig) val.innerHTML = `<a href="${esc(ig.url)}" target="_blank" rel="noopener" class="hover:text-gd">${esc(ig.label || v)}</a>`;
        }
      });
    }

    // Footer: Social-Buttons, Rechtstexte, Jahr
    const foot = $('footer');
    if (foot) {
      const socBox = $$('div.flex.gap-2', foot).find(d => $('button', d));
      const active = (site.socials || []).filter(s => s.url);
      if (socBox && active.length) {
        socBox.innerHTML = active.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.type)}" class="b3d w-9 h-9 rounded-full bg-dk-sf border border-dk-bd/30 flex items-center justify-center hover:border-gd/35 text-dk-tx hover:text-gd">${svg(s.type, 'w-4 h-4')}</a>`).join('');
        socBox.classList.add('flex-wrap');
      }
      const legal = site.legal || {};
      // Spalte „Rechtliches“: Links statt Firmendaten
      const fl = $('[data-tr="fL"]', foot); const flList = fl && fl.nextElementSibling;
      if (flList && flList.tagName === 'UL') flList.innerHTML = ['Impressum', 'Datenschutz', 'AGB'].map(k => `<li><button type="button" class="text-dk-mt text-[12px] font-light hover:text-cr transition-colors min-h-[32px]">${k}</button></li>`).join('');
      $$('button', foot).forEach(b => {
        const k = b.textContent.trim();
        const map = { Datenschutz: legal.datenschutz, Impressum: legal.impressum, AGB: legal.agb };
        if (k in map) b.onclick = () => openLegal(k, map[k]);
      });
      $$('p', foot).forEach(p => { if (/©\s*20\d\d/.test(p.textContent)) p.textContent = p.textContent.replace(/©\s*20\d\d/, '© ' + new Date().getFullYear()); });
    }

    // Neue Bereiche
    buildSections(site, posts);
    fixBrandIcons();
  }

  // ---------- Neue Bereiche: Beiträge, Videos, Galerie, Öffnungszeiten, Folgt uns ----------
  function buildSections(site, posts) {
    $$('.tv-sec').forEach(s => s.remove());
    const sec = site.sections || {};
    const tx = site.texts || {};
    const anchor = $('#faq') || $('#location') || $('#contact');
    const insertBefore = el => anchor.parentNode.insertBefore(el, anchor);
    const mk = (id, cls, html) => { const s = document.createElement('section'); s.id = id; s.className = 'tv-sec ' + cls; s.innerHTML = html; return s; };

    // Beiträge / Events
    if (sec.posts !== false && posts.length) {
      const cards = posts.map(p => {
        const media = p.video ? `<div class="aspect-[4/5] rounded-2xl overflow-hidden bg-dk-cd">${videoHTML(p.video, p.image)}</div>`
          : p.image ? `<a href="#" data-tv-zoom="${esc(p.image)}" data-tv-cap="${esc(p.title)}" class="block rounded-2xl overflow-hidden bg-cr-d dark:bg-dk-cd"><img src="${esc(p.image)}" alt="${esc(p.title)}" class="w-full aspect-[4/5] object-cover img-h" loading="lazy"></a>` : '';
        const link = p.link_url ? `<a href="${esc(p.link_url)}" ${/^https?:/.test(p.link_url) ? 'target="_blank" rel="noopener"' : ''} class="b3d inline-flex items-center gap-2 bg-gd text-br px-5 py-2.5 rounded-full text-[11px] font-bold tracking-wider uppercase min-h-[44px]">${esc(p.link_label || t('more'))}</a>` : '';
        return `<article id="post-${esc(p.id)}" class="rv group flex flex-col">${media}
<div class="pt-4 flex-1 flex flex-col">${p.event_date ? `<div class="flex items-center gap-1.5 text-gd text-[11px] font-semibold tracking-wider uppercase mb-1.5">${svg('calendar', 'w-3.5 h-3.5')}${esc(p.event_date)}</div>` : ''}
<h3 class="font-display text-xl font-bold text-br dark:text-cr mb-1.5">${esc(p.title)}</h3>${p.body ? `<p class="text-sm text-br-l dark:text-dk-mt leading-relaxed mb-4">${nl2br(p.body)}</p>` : ''}
<div class="mt-auto flex flex-wrap items-center gap-2">${link}<button type="button" data-tv-share="/#post-${esc(p.id)}" data-tv-title="${esc(p.title)}" data-tv-text="${esc(p.body || '')}" class="inline-flex items-center gap-2 border border-gd/30 text-gd px-4 py-2.5 rounded-full text-[11px] font-bold tracking-wider uppercase min-h-[44px] hover:bg-gd/10">${svg('share', 'w-3.5 h-3.5')}<span data-tvl="share">${esc(t('share'))}</span></button></div></div></article>`;
      }).join('');
      insertBefore(mk('aktuelles', 'py-24 md:py-32 bg-w relative overflow-hidden', `<div class="max-w-7xl mx-auto px-5">${sectionHead('★', 'news', fancyTitle(tx.postsTitle || t('news')))}<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">${cards}</div></div>`));
    }

    // Videos
    const vids = (site.videos || []).filter(v => v && v.url);
    if (sec.videos !== false && vids.length) {
      const cards = vids.map(v => { const info = videoInfo(v.url) || {}; return `<div class="rv"><div class="${info.vertical ? 'aspect-[9/16] max-w-sm mx-auto' : 'aspect-video'} rounded-2xl overflow-hidden shadow-xl bg-dk-cd">${videoHTML(v.url, v.poster)}</div>${v.title ? `<p class="mt-3 font-display text-lg font-bold text-br dark:text-cr">${esc(v.title)}</p>` : ''}</div>`; }).join('');
      insertBefore(mk('videos', 'py-24 md:py-32 bg-wa relative overflow-hidden', `<div class="max-w-7xl mx-auto px-5">${sectionHead('▶', 'videos', fancyTitle(tx.videosTitle || t('videos')))}<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">${cards}</div></div>`));
    }

    // Galerie
    const gal = (site.gallery || []).filter(Boolean);
    if (sec.gallery !== false && gal.length) {
      // Handy: erst 6, Tablet 9, PC 12 Fotos – Rest über „Mehr anzeigen“
      const more = i => (i >= 12 ? 'tv-x6 tv-x9 tv-x12' : i >= 9 ? 'tv-x6 tv-x9' : i >= 6 ? 'tv-x6' : '');
      const items = gal.map((u, i) => `<a href="#" data-tv-zoom="${esc(u)}" class="tv-gal-item block overflow-hidden rounded-xl bg-cr-d dark:bg-dk-cd ${i % 7 === 0 ? 'sm:row-span-2' : ''} ${more(i)}"><img src="${esc(u)}" alt="The Visit Coffee Roastery – Foto ${i + 1}" class="w-full h-full object-cover img-h" loading="lazy"></a>`).join('');
      const moreBtn = gal.length > 6 ? `<div class="tv-more text-center mt-8 ${gal.length <= 9 ? 'sm:hidden' : gal.length <= 12 ? 'lg:hidden' : ''}"><button type="button" onclick="this.parentNode.previousElementSibling.classList.add('tv-gal-all')" class="b3d inline-flex items-center gap-2 border border-gd/40 text-gd px-7 py-3 rounded-full text-[11px] tracking-[.12em] uppercase font-bold min-h-[46px] hover:bg-gd/10"><span data-tvl="moreGal">${esc(t('moreGal'))}</span> (${gal.length})</button></div>` : '';
      insertBefore(mk('galerie', 'py-24 md:py-32 bg-wc relative overflow-hidden', `<div class="max-w-7xl mx-auto px-5">${sectionHead('◎', 'gallery', fancyTitle(tx.galleryTitle || t('gallery')))}<div class="tv-gal grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">${items}</div>${moreBtn}</div></div>`));
    }

    // Öffnungszeiten + Karte (nach dem Standort-Bereich)
    const loc = $('#location');
    if (loc && (sec.hours !== false || sec.map !== false)) {
      const C = site.contact || {};
      const lines = ((site.hours || {}).lines || []).map(l => `<div class="flex justify-between gap-4 py-2.5 border-b border-br/8 dark:border-dk-bd/40"><span class="text-br dark:text-cr font-medium">${esc(l.d)}</span><span class="text-br-l dark:text-dk-tx tabular-nums">${esc(l.t)}</span></div>`).join('');
      const q = encodeURIComponent(C.address || 'Hallesches Ufer 40, 10963 Berlin');
      const map = sec.map !== false ? `<div class="rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-dk-cd"><button type="button" class="tv-vfacade group relative w-full h-full overflow-hidden" data-src="https://www.google.com/maps?q=${q}&output=embed"><img src="${esc((site.images || {}).location || '/assets/img/tv-043.webp')}" alt="" class="absolute inset-0 w-full h-full object-cover opacity-50"><span class="relative z-10 flex flex-col items-center justify-center h-full gap-2 text-white px-4 text-center">${svg('google', 'w-12 h-12 text-gd')}<span class="text-xs font-semibold tracking-wider uppercase" data-tvl="map">${esc(t('map'))}</span><span class="text-[10px] text-white/70">Google Maps · ${esc(t('extNote'))}</span></span></button></div>` : '';
      const s = mk('oeffnungszeiten', 'py-20 md:py-24 bg-wa relative overflow-hidden', `<div class="max-w-7xl mx-auto px-5 grid lg:grid-cols-2 gap-10 items-center">
<div class="rv"><div class="flex items-center gap-2 text-gd mb-3">${svg('clock', 'w-5 h-5')}<span class="text-[10px] tracking-[.3em] uppercase font-bold" data-tvl="hours">${esc(t('hours'))}</span></div>
<h2 class="font-display text-3xl md:text-[2.6rem] font-bold text-br dark:text-cr leading-tight mb-2">Die <span class="text-gd italic">Macherei</span> M40</h2><p class="text-sm text-br-l dark:text-dk-mt mb-3">${esc(C.address || '')}</p>
${(site.rating || {}).value ? `<a href="${esc(site.rating.url || C.mapsUrl || '#')}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-xs text-br dark:text-cr bg-gd/10 border border-gd/25 rounded-full px-3.5 py-2 mb-6 min-h-[40px]"><span class="text-gd">★</span><b>${esc(site.rating.value)}</b><span class="text-br-l dark:text-dk-mt">· ${esc(site.rating.count || '')} <span data-tvl="rvCount">${esc(t('rvCount'))}</span></span></a>` : ''}
<h3 class="font-display text-lg font-bold text-br dark:text-cr mb-1" data-tvl="hours">${esc(t('hours'))}</h3><div class="mb-7">${lines}</div>
<div class="flex flex-wrap gap-3"><a href="${esc(C.mapsUrl || '#')}" target="_blank" rel="noopener" class="b3d glow bg-br dark:bg-gd text-cr dark:text-dk-bg px-7 py-3 rounded-full text-[11px] tracking-[.1em] uppercase font-bold min-h-[44px] inline-flex items-center gap-2">${svg('google', 'w-4 h-4')}<span data-tvl="route">${esc(t('route'))}</span></a>
${C.reserveEmail ? `<a href="mailto:${esc(C.reserveEmail)}" class="border border-gd/35 text-gd px-6 py-3 rounded-full text-[11px] tracking-[.1em] uppercase font-bold min-h-[44px] inline-flex items-center gap-2"><span data-tvl="reserve">${esc(t('reserve'))}</span></a>` : ''}</div></div>
<div class="rv r2">${map}</div></div>`);
      loc.parentNode.insertBefore(s, loc.nextSibling);
      // Doppelter Standort-Bereich: ausblenden, Links/Buttons auf den neuen Bereich umleiten
      loc.classList.add('tv-merged');
      $$('a[href="#location"]').forEach(a => { a.setAttribute('href', '#oeffnungszeiten'); });
    }

    // Folgt uns
    const soc = (site.socials || []).filter(x => x.url);
    if (sec.follow !== false && soc.length) {
      const btns = soc.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener" class="b3d inline-flex items-center gap-2.5 bg-white/8 border border-white/15 text-cr px-5 py-3 rounded-full text-sm hover:border-gd/50 hover:text-gd min-h-[44px]">${svg(x.type, 'w-5 h-5')}<span>${esc(x.label || x.type)}</span></a>`).join('');
      const s = mk('folgt-uns', 'py-16 bg-br dark:bg-dk-sf relative overflow-hidden', `<div class="max-w-5xl mx-auto px-5 text-center"><h2 class="rv font-display text-3xl md:text-4xl font-bold text-cr mb-8">${fancyTitle(tx.followTitle || t('follow'))}</h2><div class="rv r1 flex flex-wrap justify-center gap-3">${btns}</div></div>`);
      const contact = $('#contact');
      if (contact) contact.parentNode.insertBefore(s, contact); else insertBefore(s);
    }

    // Navigation: Links zu neuen Bereichen
    const navBox = $$('#nav .hidden.lg\\:flex')[0];
    const addNav = (href, key) => {
      if (!$('#' + href)) return;
      if (navBox && !$(`a[href="#${href}"]`, navBox)) {
        const a = document.createElement('a'); a.href = '#' + href; a.className = 'nl tv-nav text-[10px] tracking-[.12em] uppercase text-br-l dark:text-dk-mt hover:text-gd transition-colors'; a.setAttribute('data-tvl', key); a.textContent = t(key);
        const contactLink = $('a[href="#contact"]', navBox); navBox.insertBefore(a, contactLink || null);
      }
      const mob = $('#mobMenu');
      if (mob && !$(`a[href="#${href}"]`, mob)) {
        const ref = $('a[href="#contact"]', mob);
        if (ref) { const a = ref.cloneNode(false); a.href = '#' + href; a.removeAttribute('data-tr'); a.setAttribute('data-tvl', key); a.textContent = t(key); a.classList.add('tv-nav'); a.addEventListener('click', () => { if (typeof togMob === 'function' && mob.classList.contains('open')) togMob(); }); mob.insertBefore(a, ref); }
      }
    };
    addNav('aktuelles', 'news'); addNav('galerie', 'gallery');
    $$('.tv-nav, .tv-sec a[href^="#"]').forEach(a => {
      if (a.dataset.tvScroll) return; a.dataset.tvScroll = '1';
      a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h && h.length > 1 && $(h)) { e.preventDefault(); $(h).scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
    });
    $$('.tv-sec').forEach(observe);
  }

  function relabel() { $$('[data-tvl]').forEach(e => { const k = e.getAttribute('data-tvl'); if (L.de[k]) e.textContent = t(k); }); }

  // ---------- Formulare wirklich absenden ----------
  function collect(form) {
    const out = { fields: {} };
    $$('input,select,textarea', form).forEach(el => {
      if (el.type === 'submit' || el.name === 'website') return;
      const lab = (el.closest('div') && $('label', el.closest('div'))) ? $('label', el.closest('div')).textContent.trim() : (el.placeholder || el.name || el.id || el.type);
      const v = el.value.trim();
      if (!v) return;
      out.fields[lab] = v;
      if (el.type === 'email' || /e-?mail/i.test(lab)) out.email = out.email || v;
      else if (el.type === 'tel' || /telefon|phone/i.test(lab)) out.phone = out.phone || v;
      else if (/name/i.test(lab) && !out.name) out.name = v;
      else if (el.tagName === 'SELECT' && !out.subject) out.subject = v;
    });
    out.body = Object.entries(out.fields).map(([k, v]) => `${k}: ${v}`).join('\n');
    return out;
  }
  function addHoneypot(form) {
    if ($('input[name="website"]', form)) return;
    const hp = document.createElement('input'); hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off'; hp.setAttribute('aria-hidden', 'true'); hp.className = 'tv-hp';
    form.appendChild(hp);
  }
  function wrapForm(fnName, kind) {
    const orig = window[fnName];
    if (typeof orig !== 'function' || orig.__tv) return;
    const w = async function (e) {
      e.preventDefault();
      const form = e.target;
      const d = collect(form);
      const hp = $('input[name="website"]', form);
      try {
        const r = await fetch('/api/form', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind, name: d.name, email: d.email, phone: d.phone, subject: d.subject || kind, body: d.body, website: hp ? hp.value : '', meta: { lang: lang(), page: location.pathname } }) });
        if (!r.ok) throw new Error(r.status);
        orig.call(this, e);
      } catch (_) {
        toast('⚠️ ' + t('err'));
      }
    };
    w.__tv = true;
    window[fnName] = w;
  }
  function initForms() {
    $$('form').forEach(addHoneypot);
    wrapForm('subOrder', 'order'); wrapForm('subCont', 'contact'); wrapForm('subNl', 'newsletter');
  }

  // ---------- Sprache: nach Wechsel neu beschriften, merken, Titel/App-Sprache anpassen ----------
  const store = { get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) { } } };
  function langMeta(l) {
    document.documentElement.lang = l;
    const T = L[l] || L.de; document.title = T.docTitle;
    const md = $('meta[name="description"]'); if (md) md.setAttribute('content', T.docDesc);
    const mf = $('#tv-manifest'); if (mf) mf.setAttribute('href', `/manifest-${LANGS.includes(l) ? l : 'de'}.webmanifest`);
    if (instBox) fillInstall();
  }
  function hookLang() {
    const orig = window.setLang;
    if (typeof orig !== 'function' || orig.__tv) return;
    const w = function (l) { orig.apply(this, arguments); relabel(); fixBrandIcons(); sweepBroken(); if (LANGS.includes(l)) { store.set('tv-lang', l); langMeta(l); } ariaLabels(); };
    w.__tv = true; window.setLang = w;
  }
  // Sprache beim Start: ?lang=… (z. B. aus der installierten App) > zuletzt gewählte Sprache > Deutsch
  function initLang() {
    const q = new URLSearchParams(location.search).get('lang');
    const l = LANGS.includes(q) ? q : store.get('tv-lang');
    if (LANGS.includes(l) && l !== lang() && typeof window.setLang === 'function') window.setLang(l);
    else langMeta(lang());
  }

  // ---------- Ladebildschirm kürzer ----------
  function fastLoader() {
    try { if (typeof ldInt !== 'undefined') clearInterval(ldInt); } catch (_) { }
    const f = document.getElementById('loaderFill'); if (f) f.style.width = '100%';
    const p = document.getElementById('preloader'); if (p) requestAnimationFrame(() => setTimeout(() => p.classList.add('done'), 150));
  }

  // ---------- Barrierefreiheit: Beschriftungen für Symbol-Knöpfe ----------
  function ariaLabels() {
    const byIcon = { 'arrow-up': 'toTop', x: 'close', 'chevron-left': 'prev', 'chevron-right': 'next' };
    $$('button, a, [onclick]').forEach(b => {
      if (b.textContent.trim() || (b.getAttribute('aria-label') && !b.dataset.tvAria)) return;
      const ic = $('[data-lucide]', b); const k = (ic && byIcon[ic.getAttribute('data-lucide')]) || (b.id === 'mobBtn' ? 'menuBtn' : b.classList.contains('th-sw') ? 'theme' : '');
      if (!k) return;
      b.setAttribute('aria-label', t(k)); b.dataset.tvAria = '1';
      if (b.tagName === 'DIV') { b.setAttribute('role', 'button'); b.tabIndex = 0; }
    });
    $$('.s-arr').forEach(a => { if (!a.dataset.tvKey) { a.dataset.tvKey = '1'; a.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); a.click(); } }); } });
  }

  // ---------- Hero: Wischen auf dem Handy ----------
  function heroSwipe() {
    const h = $('#hero'); if (!h || h.dataset.tvSwipe) return; h.dataset.tvSwipe = '1';
    let x0 = null, y0 = null;
    h.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    h.addEventListener('touchend', e => {
      if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      try { if (dx < 0 && typeof nxtSl === 'function') nxtSl(); else if (dx > 0 && typeof prvSl === 'function') prvSl(); } catch (_) { }
    }, { passive: true });
  }

  // ---------- Mobile Aktionsleiste (Speisekarte · Route · Reservieren) ----------
  function actionBar(site) {
    if ($('.tv-bar')) return;
    const C = site.contact || {};
    const mail = C.reserveEmail || C.email;
    const bar = document.createElement('nav'); bar.className = 'tv-bar'; bar.setAttribute('aria-label', 'Schnellzugriff');
    bar.innerHTML = `<a href="#menu" data-tvbar="menu"><span data-tvl="barMenu">${esc(t('barMenu'))}</span></a>
<a href="${esc(C.mapsUrl || '#')}" target="_blank" rel="noopener">${svg('google', 'w-4 h-4')}<span data-tvl="barRoute">${esc(t('barRoute'))}</span></a>
${mail ? `<a class="tv-main" href="mailto:${esc(mail)}?subject=${encodeURIComponent('Reservierung')}">${svg('calendar', 'w-4 h-4')}<span data-tvl="barReserve">${esc(t('barReserve'))}</span></a>` : ''}`;
    $('a[data-tvbar="menu"]', bar).addEventListener('click', e => { e.preventDefault(); const m = $('#menu'); if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    document.body.appendChild(bar); document.body.classList.add('tv-has-bar');
    const hero = $('#hero');
    const upd = () => { const past = !hero || hero.getBoundingClientRect().bottom < 80; const modal = $('.md-ov.open') || $('#mobMenu.open') || $('.tv-lb.open') || $('.tv-legal.open'); bar.classList.toggle('show', past && !modal); };
    addEventListener('scroll', upd, { passive: true }); setInterval(upd, 1200); upd();
  }

  // ---------- Bestellformular: Abholzeit + Hinweis Bezahlung ----------
  function orderExtras() {
    const f = $('#orderMd form'); if (!f || $('.tv-pick', f)) return;
    const item = $('#ordItem', f); const row = item && item.closest('div'); if (!row) return;
    const d = document.createElement('div'); d.className = 'tv-pick';
    d.innerHTML = `<label class="block text-[10px] tracking-wider uppercase text-br-l dark:text-dk-mt mb-1 font-semibold" data-tvl="pickup">${esc(t('pickup'))}</label><select name="abholzeit" class="w-full bg-transparent border-b border-br/8 dark:border-dk-bd focus:border-gd outline-none py-2.5 text-sm dark:text-dk-tx">${['pickNow', 'pick15', 'pick30', 'pick60', 'pickOther'].map(k => `<option data-tvl="${k}" class="text-br">${esc(t(k))}</option>`).join('')}</select>`;
    row.after(d);
    const btn = $('button[type="submit"]', f);
    if (btn) { const n = document.createElement('p'); n.className = 'text-[11px] text-br-l dark:text-dk-mt text-center mt-3'; n.setAttribute('data-tvl', 'payNote'); n.textContent = t('payNote'); btn.after(n); }
  }

  // ---------- App-Installation (PWA) ----------
  let deferredPrompt = null, instBox = null, instMode = '', instReady = false;
  const isStandalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMacSafari = !isIOS && /Macintosh/.test(ua) && /Safari\//.test(ua) && !/Chrome|Chromium|Edg|OPR|Firefox/.test(ua);
  const dismissedRecently = () => { const v = +store.get('tv-inst-no') || 0; return Date.now() - v < 7 * 864e5; };
  function fillInstall() {
    if (!instBox) return;
    const shareIco = '<svg class="tv-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
    const text = instMode === 'ios' ? esc(t('iosText')).replace('{share}', shareIco) : instMode === 'mac' ? esc(t('macText')) : esc(t('instText'));
    instBox.innerHTML = `<img src="/assets/pwa/icon-192.png" alt=""><div class="min-w-0 pr-6"><h4>${esc(t('instTitle'))}</h4><p>${text}</p><div class="tv-inst-btns">${instMode === 'prompt' ? `<button type="button" class="tv-ok">${esc(t('instBtn'))}</button><button type="button" class="tv-no">${esc(t('instLater'))}</button>` : `<button type="button" class="tv-no">${esc(t('ok'))}</button>`}</div></div><button type="button" class="tv-x" aria-label="${esc(t('close'))}">${svg('x', 'w-5 h-5')}</button>`;
  }
  function hideInstall(remember) { if (instBox) instBox.classList.remove('show'); if (remember) store.set('tv-inst-no', String(Date.now())); }
  function showInstall(mode, force) {
    if (isStandalone() || location.pathname.startsWith('/admin')) return;
    if (!force && dismissedRecently()) return;
    instMode = mode;
    if (!instBox) {
      instBox = document.createElement('div'); instBox.className = 'tv-inst'; instBox.setAttribute('role', 'dialog'); instBox.setAttribute('aria-live', 'polite');
      instBox.addEventListener('click', async e => {
        if (e.target.closest('.tv-ok') && deferredPrompt) {
          const p = deferredPrompt; deferredPrompt = null; hideInstall(false);
          try { await p.prompt(); const r = await p.userChoice; if (r && r.outcome === 'dismissed') store.set('tv-inst-no', String(Date.now())); } catch (_) { }
        } else if (e.target.closest('.tv-no') || e.target.closest('.tv-x')) hideInstall(true);
      });
      document.body.appendChild(instBox);
    }
    fillInstall(); requestAnimationFrame(() => instBox.classList.add('show'));
  }
  function initPWA() {
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => { }), { once: true });
    }
    // Android / Windows / ChromeOS (Chrome, Edge, Samsung Internet, Opera): echter Installationsdialog
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; if (instReady) showInstall('prompt'); updInstLinks(); });
    addEventListener('appinstalled', () => { deferredPrompt = null; hideInstall(false); toast('✅ ' + t('installed')); store.set('tv-inst-no', String(Date.now() + 3650 * 864e5)); updInstLinks(); });
    // nach 2,5 Sekunden anbieten
    setTimeout(() => {
      instReady = true;
      if (deferredPrompt) showInstall('prompt');
      else if (isIOS && !isStandalone()) showInstall('ios');
      else if (isMacSafari && !isStandalone()) showInstall('mac');
    }, 2500);
    // „App installieren“ im Footer und im Handy-Menü (falls Hinweis weggeklickt wurde)
    const addLink = (parent, cls) => { if (!parent || $('.tv-inst-link', parent)) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'tv-inst-link ' + cls; b.setAttribute('data-tvl', 'instLink'); b.textContent = t('instLink'); b.addEventListener('click', () => { if (typeof togMob === 'function' && $('#mobMenu.open')) togMob(); showInstall(deferredPrompt ? 'prompt' : isIOS ? 'ios' : isMacSafari ? 'mac' : 'prompt', true); }); parent.appendChild(b); };
    const fl = $('footer [data-tr="fL"] + ul'); if (fl) { const li = document.createElement('li'); fl.appendChild(li); addLink(li, 'text-gd text-[12px] font-light hover:text-cr transition-colors'); }
    addLink($('#mobMenu'), 'font-display text-xl text-gd mt-2');
    updInstLinks();
  }
  function updInstLinks() { $$('.tv-inst-link').forEach(b => { b.style.display = (isStandalone() || !(deferredPrompt || isIOS || isMacSafari)) ? 'none' : ''; }); }

  // ---------- Start ----------
  async function start() {
    fixBrandIcons(); initForms(); hookLang();
    let data = window.__TV_CONTENT;
    if (!data) { try { const r = await fetch('/api/content', { cache: 'no-store' }); if (r.ok) data = await r.json(); } catch (_) { } }
    if (!data) data = { site: { brand: { logo: '/assets/logo.webp' }, images: { hero: [null, null, null, null, '/assets/img/tv-043.webp'], fallback: FALLBACK_IMG } }, posts: [] };
    try { apply(data); } catch (e) { console.warn('[TV-CMS]', e); }
    // Erweiterungen 2026-11-29 – jede einzeln abgesichert, damit ein Fehler nichts anderes blockiert
    const safe = (fn, ...a) => { try { fn(...a); } catch (e) { console.warn('[TV-CMS]', fn.name, e); } };
    safe(initLang); safe(orderExtras); safe(heroSwipe); safe(actionBar, (data && data.site) || {}); safe(ariaLabels); safe(initPWA); safe(enhanceImgs);
    safe(() => { let tm; new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(() => { enhanceImgs(); ariaLabels(); }, 120); }).observe(document.body, { childList: true, subtree: true }); });
    fastLoader();
    sweepBroken(); setTimeout(sweepBroken, 2500); setTimeout(sweepBroken, 6000);
    // Deep-Link auf Beitrag
    if (location.hash && location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 1200); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
