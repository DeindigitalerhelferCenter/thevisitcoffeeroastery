/* The Visit – Admin-Oberfläche (Deutsch/Türkisch) */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ORIGIN = location.origin;
  let TOKEN = '';
  try { TOKEN = localStorage.getItem('tv_admin') || ''; } catch (_) { }
  let SITE = null, DEFAULTS = null, POSTS = [], MEDIA = [], BUILTIN = [], MESSAGES = [];
  let dirty = false, tab = 'posts';

  // ---------- Grundfunktionen ----------
  function toast(m, ms = 2600) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), ms); }
  async function api(path, opt = {}) {
    const o = { ...opt, headers: { ...(opt.headers || {}), authorization: 'Bearer ' + TOKEN } };
    if (o.body && !(o.body instanceof FormData) && typeof o.body !== 'string') { o.body = JSON.stringify(o.body); o.headers['content-type'] = 'application/json'; }
    const r = await fetch('/api/admin/' + path, o);
    if (r.status === 401) { logout(); throw new Error('Bitte neu anmelden / Lütfen tekrar giriş yapın'); }
    const ct = r.headers.get('content-type') || '';
    const data = ct.includes('json') ? await r.json() : await r.text();
    if (!r.ok) throw new Error((data && data.error) || ('HTTP ' + r.status));
    return data;
  }
  function setDirty(v = true) { dirty = v; $('#dirty').hidden = !v; }
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  function set(obj, path, val) { const ks = path.split('.'); let o = obj; ks.slice(0, -1).forEach(k => { if (o[k] == null || typeof o[k] !== 'object') o[k] = {}; o = o[k]; }); o[ks[ks.length - 1]] = val; }
  const abs = u => (u && u.startsWith('/') ? ORIGIN + u : u);
  const isVideo = u => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(u || '') || /\/media\/video\//.test(u || '');

  // ---------- Login ----------
  async function login(pw) {
    const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ password: pw }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || 'Fehler');
    TOKEN = d.token; try { localStorage.setItem('tv_admin', TOKEN); } catch (_) { }
  }
  function logout() { TOKEN = ''; try { localStorage.removeItem('tv_admin'); } catch (_) { } $('#app').hidden = true; $('#login').hidden = false; }
  $('#loginForm').addEventListener('submit', async e => {
    e.preventDefault(); $('#loginErr').textContent = '';
    try { await login($('#pw').value); $('#pw').value = ''; await boot(); } catch (err) { $('#loginErr').textContent = err.message; }
  });
  $('#logout').onclick = () => { if (!dirty || confirm('Ungespeicherte Änderungen verwerfen? / Kaydedilmemiş değişiklikler silinsin mi?')) { setDirty(false); logout(); } };

  async function boot() {
    const s = await api('site');
    SITE = s.site; DEFAULTS = s.defaults;
    try { BUILTIN = await (await fetch('/assets/manifest.json')).json(); } catch (_) { BUILTIN = []; }
    await Promise.all([loadPosts(), loadMedia(), loadMessages()]);
    $('#login').hidden = true; $('#app').hidden = false;
    render();
  }
  async function loadPosts() { POSTS = (await api('posts')).posts; }
  async function loadMedia() { MEDIA = (await api('media')).media; }
  async function loadMessages() { MESSAGES = (await api('messages')).messages; const n = MESSAGES.filter(m => !m.is_read).length; $('#unread').hidden = !n; $('#unread').textContent = n; }

  $('#saveSite').onclick = saveSite;
  async function saveSite() {
    try { await api('site', { method: 'PUT', body: { site: SITE } }); setDirty(false); toast('✅ Gespeichert – Webseite ist aktualisiert / Kaydedildi'); }
    catch (e) { toast('⚠️ ' + e.message, 5000); }
  }

  $('#tabs').addEventListener('click', e => { const b = e.target.closest('button[data-tab]'); if (!b) return; tab = b.dataset.tab; $$('#tabs button').forEach(x => x.classList.toggle('act', x === b)); render(); });

  // ---------- Formular-Helfer (bindet Felder an SITE) ----------
  function field(path, label, type = 'text', hint = '') {
    const v = get(SITE, path) ?? '';
    if (type === 'textarea') return `<label>${label}<textarea data-bind="${path}">${esc(v)}</textarea></label>${hint ? `<small class="hint">${hint}</small>` : ''}`;
    if (type === 'checkbox') return `<label><input type="checkbox" data-bind="${path}" ${v !== false ? 'checked' : ''}>${label}</label>`;
    return `<label>${label}<input type="${type}" data-bind="${path}" value="${esc(v)}"></label>${hint ? `<small class="hint">${hint}</small>` : ''}`;
  }
  function bindFields(root) {
    $$('[data-bind]', root).forEach(el => {
      el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => { set(SITE, el.dataset.bind, el.type === 'checkbox' ? el.checked : el.value); setDirty(); });
    });
  }
  function imgSlot(path, label) {
    const v = get(SITE, path) || '';
    return `<div class="imgslot">${v ? (isVideo(v) ? `<video src="${esc(v)}" class="ph" muted></video>` : `<img src="${esc(v)}" alt="">`) : '<div class="ph"></div>'}<div class="info"><b>${label}</b><br>${esc(v || '— Original —')}</div>
<button class="btn sm" data-pick="${path}">Wählen / Seç</button>${v ? `<button class="btn sm ghost" data-clear="${path}">✕</button>` : ''}</div>`;
  }
  function bindSlots(root, rerender) {
    $$('[data-pick]', root).forEach(b => b.onclick = async () => { const u = await pickImage(); if (u) { set(SITE, b.dataset.pick, u); setDirty(); rerender(); } });
    $$('[data-clear]', root).forEach(b => b.onclick = () => { set(SITE, b.dataset.clear, ''); setDirty(); rerender(); });
  }

  // ---------- Bildauswahl ----------
  let pickResolve = null;
  const CATS = { all: 'Alle / Tümü', upload: 'Hochgeladen / Yüklenen', gebaeude: 'Gebäude / Bina', essen: 'Essen / Yemek', innen: 'Innen / İç mekân', logo: 'Logo', 'logo-banner': 'Logo-Banner', 'event-plakat': 'Event-Plakate', 'werbung-plakat': 'Werbe-Plakate / Afiş', 'web-original': 'Alte Webseite', 'web-mockup': 'Web-Mockups', screenshot: 'Screenshots' };
  function allImages() {
    const up = MEDIA.map(m => ({ url: m.url, cat: 'upload', name: m.name, kind: m.kind }));
    const bi = BUILTIN.map(b => ({ url: b.url, cat: b.cat, name: b.id, kind: 'image' }));
    return up.concat(bi);
  }
  function renderPick() {
    const c = $('#pickCat').value;
    $('#pickGrid').innerHTML = allImages().filter(i => c === 'all' || i.cat === c).map(i => `<div class="mitem" data-url="${esc(i.url)}">${i.kind === 'video' ? `<video src="${esc(i.url)}" muted preload="metadata"></video>` : `<img class="thumb" src="${esc(i.url)}" loading="lazy" alt="">`}<div class="cap">${esc(i.name)}</div></div>`).join('') || '<p class="muted">Keine Bilder</p>';
  }
  function pickImage() {
    return new Promise(res => {
      pickResolve = res;
      $('#pickCat').innerHTML = Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
      $('#pickUrl').value = '';
      renderPick(); $('#picker').hidden = false;
    });
  }
  function closePick(v) { $('#picker').hidden = true; if (pickResolve) { pickResolve(v || ''); pickResolve = null; } }
  $('#pickCat').onchange = renderPick;
  $('#pickGrid').addEventListener('click', e => { const it = e.target.closest('.mitem'); if (it) closePick(it.dataset.url); });
  $('#picker').addEventListener('click', e => { if (e.target.id === 'picker' || e.target.closest('[data-close]')) closePick(''); });
  $('#pickUrlOk').onclick = () => { const v = $('#pickUrl').value.trim(); if (v) closePick(v); };
  $('#pickUpload').onchange = async e => { const f = e.target.files[0]; if (!f) return; const r = await uploadFile(f); e.target.value = ''; if (r) closePick(r.url); };

  // ---------- Upload ----------
  function uploadFile(file, onProgress) {
    return new Promise(resolve => {
      const fd = new FormData(); fd.append('file', file);
      const x = new XMLHttpRequest();
      x.open('POST', '/api/admin/media'); x.setRequestHeader('authorization', 'Bearer ' + TOKEN);
      x.upload.onprogress = ev => { if (onProgress && ev.lengthComputable) onProgress(ev.loaded / ev.total); };
      x.onload = async () => {
        let d = {}; try { d = JSON.parse(x.responseText); } catch (_) { }
        if (x.status >= 200 && x.status < 300 && d.ok) { await loadMedia(); toast('✅ Hochgeladen / Yüklendi: ' + file.name); resolve(d); }
        else { toast('⚠️ ' + (d.error || ('Upload-Fehler ' + x.status)), 5000); resolve(null); }
      };
      x.onerror = () => { toast('⚠️ Netzwerkfehler / Ağ hatası', 5000); resolve(null); };
      x.send(fd);
    });
  }

  // ---------- Teilen ----------
  function shareButtons(url, text) {
    const full = abs(url); const t = encodeURIComponent((text ? text + ' ' : '') + full);
    return `<div class="share-row"><a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/?text=${t}">WhatsApp</a>
<a class="btn sm" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(full)}">Facebook</a>
<a class="btn sm" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(full)}&text=${encodeURIComponent(text || '')}">Telegram</a>
<button class="btn sm" data-copy="${esc(full)}">🔗 Link</button>
${navigator.share ? `<button class="btn sm" data-nshare="${esc(full)}" data-ntext="${esc(text || '')}">📲 Teilen</button>` : ''}</div>`;
  }
  document.addEventListener('click', async e => {
    const c = e.target.closest('[data-copy]');
    if (c) { try { await navigator.clipboard.writeText(c.dataset.copy); toast('🔗 Kopiert / Kopyalandı'); } catch (_) { prompt('Link:', c.dataset.copy); } }
    const n = e.target.closest('[data-nshare]');
    if (n) { try { await navigator.share({ url: n.dataset.nshare, text: n.dataset.ntext }); } catch (_) { } }
  });

  // ======================= Seiten =======================
  function render() {
    const m = $('#main');
    ({ posts: renderPosts, media: renderMedia, home: renderHome, contact: renderContact, videos: renderVideos, menu: renderMenu, reviews: renderReviews, texts: renderTexts, messages: renderMessages, backup: renderBackup })[tab](m);
  }

  // ---- Beiträge
  function renderPosts(m) {
    m.innerHTML = `<div class="card"><div class="row between wrap"><div><h2>Beiträge & Events · Paylaşımlar</h2><p class="muted">Erscheinen auf der Webseite unter „Aktuelles“. Jeder Beitrag hat einen eigenen Link zum Teilen.<br>Web sitesinde „Aktuelles“ bölümünde görünür. Her paylaşımın kendi linki var.</p></div>
<button class="btn primary" id="newPost">＋ Neuer Beitrag / Yeni</button></div></div><div id="postList"></div>`;
    $('#newPost').onclick = () => editPost({ title: '', body: '', active: 1 });
    $('#postList').innerHTML = POSTS.map(p => `<div class="list-item">${p.image ? `<img src="${esc(p.image)}" alt="">` : '<img alt="">'}<div class="body">
<div><span class="badge ${p.active ? 'on' : 'off'}">${p.active ? 'Sichtbar / Görünür' : 'Versteckt / Gizli'}</span>${p.pinned ? '<span class="badge">📌 Oben</span>' : ''}${p.video ? '<span class="badge">🎬 Video</span>' : ''}${p.show_until ? `<span class="badge">bis ${esc(p.show_until)}</span>` : ''}</div>
<h3>${esc(p.title)}</h3>${p.event_date ? `<div class="muted">📅 ${esc(p.event_date)}</div>` : ''}<div class="muted">${esc((p.body || '').slice(0, 140))}</div>
<div class="row wrap gap" style="margin-top:8px"><button class="btn sm" data-edit="${p.id}">✏️ Bearbeiten</button><button class="btn sm" data-toggle="${p.id}">${p.active ? '🙈 Verstecken' : '👁 Zeigen'}</button><button class="btn sm danger" data-del="${p.id}">🗑 Löschen</button>${p.image ? `<a class="btn sm" href="${esc(p.image)}" download>⬇ Bild</a>` : ''}</div>
${shareButtons('/#post-' + p.id, p.title)}</div></div>`).join('') || '<p class="muted">Noch keine Beiträge.</p>';
    $$('[data-edit]', m).forEach(b => b.onclick = () => editPost(POSTS.find(p => p.id === b.dataset.edit)));
    $$('[data-toggle]', m).forEach(b => b.onclick = async () => { const p = POSTS.find(x => x.id === b.dataset.toggle); await api('posts/' + p.id, { method: 'PUT', body: { active: p.active ? 0 : 1 } }); await loadPosts(); render(); toast('✅'); });
    $$('[data-del]', m).forEach(b => b.onclick = async () => { if (!confirm('Beitrag löschen? / Silinsin mi? (Eine Sicherung wird automatisch angelegt)')) return; await api('posts/' + b.dataset.del, { method: 'DELETE' }); await loadPosts(); render(); toast('🗑 Gelöscht / Silindi'); });
  }
  function editPost(p) {
    const box = document.createElement('div'); box.className = 'modal';
    const d = { ...p };
    const draw = () => {
      box.innerHTML = `<div class="modal-card"><div class="row between"><h2>${p.id ? 'Beitrag bearbeiten' : 'Neuer Beitrag'} · Paylaşım</h2><button class="btn ghost" data-x>✕</button></div>
<label>Titel / Başlık<input id="pT" value="${esc(d.title)}" required></label>
<label>Text / Metin<textarea id="pB">${esc(d.body)}</textarea></label>
<div class="grid2"><label>Datum/Uhrzeit (frei) · Tarih<input id="pE" value="${esc(d.event_date)}" placeholder="Freitag, 11.12.2026 · 20:00 Uhr"></label>
<label>Reihenfolge / Sıra<input id="pS" type="number" value="${esc(d.sort || 0)}"></label></div>
<div class="imgslot">${d.image ? `<img src="${esc(d.image)}" alt="">` : '<div class="ph"></div>'}<div class="info"><b>Bild / Plakat · Resim</b><br>${esc(d.image || '—')}</div><button class="btn sm" id="pImg">Wählen / Seç</button>${d.image ? '<button class="btn sm ghost" id="pImgX">✕</button>' : ''}</div>
<label>Video (YouTube, Instagram, TikTok, Facebook-Link oder hochgeladenes Video) · Video linki<input id="pV" value="${esc(d.video)}" placeholder="https://www.instagram.com/reel/…"></label>
<div class="row wrap gap" style="margin:-4px 0 12px"><button class="btn sm" id="pVpick">🎬 Hochgeladenes Video wählen / Yüklenen videoyu seç</button></div>
<div class="grid2"><label>Button-Link (https://…, mailto:…, tel:…)<input id="pL" value="${esc(d.link_url)}"></label>
<label>Button-Text<input id="pLL" value="${esc(d.link_label)}" placeholder="Jetzt reservieren"></label>
<label>Sichtbar ab / Başlangıç<input id="pF" type="date" value="${esc(d.show_from)}"></label>
<label>Sichtbar bis / Bitiş<input id="pU" type="date" value="${esc(d.show_until)}"></label></div>
<label><input type="checkbox" id="pA" ${d.active !== 0 ? 'checked' : ''}>Auf der Webseite zeigen / Sitede göster</label>
<label><input type="checkbox" id="pP" ${d.pinned ? 'checked' : ''}>Oben anheften / Üste sabitle</label>
<div class="row gap"><button class="btn primary" id="pSave">💾 Speichern / Kaydet</button><button class="btn ghost" data-x>Abbrechen</button></div></div>`;
      const read = () => Object.assign(d, { title: $('#pT', box).value, body: $('#pB', box).value, event_date: $('#pE', box).value, sort: +$('#pS', box).value || 0, video: $('#pV', box).value.trim(), link_url: $('#pL', box).value.trim(), link_label: $('#pLL', box).value, show_from: $('#pF', box).value, show_until: $('#pU', box).value, active: $('#pA', box).checked ? 1 : 0, pinned: $('#pP', box).checked ? 1 : 0 });
      $$('[data-x]', box).forEach(b => b.onclick = () => box.remove());
      $('#pImg', box).onclick = async () => { read(); const u = await pickImage(); if (u) { d.image = u; draw(); } };
      if ($('#pImgX', box)) $('#pImgX', box).onclick = () => { read(); d.image = ''; draw(); };
      $('#pVpick', box).onclick = async () => { read(); const u = await pickImage(); if (u) { d.video = u; draw(); } };
      $('#pSave', box).onclick = async () => {
        read(); if (!d.title.trim()) { toast('Titel fehlt / Başlık eksik'); return; }
        try { if (p.id) await api('posts/' + p.id, { method: 'PUT', body: d }); else await api('posts', { method: 'POST', body: d }); box.remove(); await loadPosts(); render(); toast('✅ Gespeichert – sofort online / Kaydedildi'); }
        catch (e) { toast('⚠️ ' + e.message, 5000); }
      };
    };
    draw(); document.body.appendChild(box);
  }

  // ---- Medien
  function renderMedia(m) {
    m.innerHTML = `<div class="card"><h2>Medien hochladen · Medya yükle</h2><p class="muted">Bilder (JPG, PNG, WebP) und Videos (MP4, max. 95 MB). Danach überall auswählbar.<br>Resim ve video yükleyin; sonra her yerde seçilebilir.</p>
<div class="drop" id="drop">Dateien hierher ziehen oder <label class="btn sm" style="display:inline-flex">auswählen / seç<input type="file" id="files" multiple accept="image/*,video/*" hidden></label><div class="progress"><div id="prog"></div></div><div id="upInfo" class="muted"></div></div></div>
<div class="card"><div class="row between wrap"><h2>Bibliothek · Kütüphane</h2><select id="mCat" style="max-width:280px">${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div><div id="mGrid" class="media-grid"></div></div>`;
    const draw = () => {
      const c = $('#mCat').value;
      $('#mGrid').innerHTML = allImages().filter(i => c === 'all' || i.cat === c).map(i => {
        const um = MEDIA.find(x => x.url === i.url);
        return `<div class="mitem">${i.kind === 'video' ? `<video src="${esc(i.url)}" controls preload="metadata"></video>` : `<a href="${esc(i.url)}" target="_blank"><img class="thumb" src="${esc(i.url)}" loading="lazy" alt=""></a>`}<div class="cap" title="${esc(i.name)}">${esc(i.name)}</div>
<div class="acts"><button class="btn sm" data-copy="${esc(abs(i.url))}">🔗</button><a class="btn sm" href="${esc(i.url)}" download>⬇</a><a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(abs(i.url))}">WA</a>${um ? `<button class="btn sm danger" data-mdel="${um.id}">🗑</button>` : ''}</div></div>`;
      }).join('') || '<p class="muted">Leer / Boş</p>';
      $$('[data-mdel]').forEach(b => b.onclick = async () => { if (!confirm('Datei endgültig löschen? / Dosya kalıcı silinsin mi?')) return; await api('media/' + b.dataset.mdel, { method: 'DELETE' }); await loadMedia(); draw(); toast('🗑'); });
    };
    $('#mCat').onchange = draw; draw();
    const up = async files => {
      const list = Array.from(files);
      for (let i = 0; i < list.length; i++) { $('#upInfo').textContent = `${i + 1}/${list.length}: ${list[i].name}`; await uploadFile(list[i], p => $('#prog').style.width = Math.round(p * 100) + '%'); }
      $('#prog').style.width = '0'; $('#upInfo').textContent = ''; $('#mCat').value = 'upload'; draw();
    };
    $('#files').onchange = e => up(e.target.files);
    const drop = $('#drop');
    drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); };
    drop.ondragleave = () => drop.classList.remove('over');
    drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); up(e.dataTransfer.files); };
  }

  // ---- Startseite
  function renderHome(m) {
    const re = () => renderHome(m);
    const hero = SITE.images.hero || (SITE.images.hero = []);
    m.innerHTML = `<div class="card"><h2>Logo & Vorschau · Logo ve önizleme</h2>${imgSlot('brand.logo', 'Logo')}
${field('seo.title', 'Seitentitel (Google / Teilen) · Sayfa başlığı')}${field('seo.description', 'Beschreibung · Açıklama', 'textarea')}${imgSlot('seo.ogImage', 'Vorschaubild beim Teilen (1200×630) · Paylaşım resmi')}</div>
<div class="card"><h2>Slider (5 Bilder) · Kaydırıcı</h2>${[0, 1, 2, 3, 4].map(i => imgSlot('images.hero.' + i, 'Slide ' + (i + 1))).join('')}</div>
<div class="card"><h2>Weitere Bilder · Diğer resimler</h2>${imgSlot('images.about', '„Unsere Rösterei“ (Über uns)')}${imgSlot('images.location', 'Standort-Bild · Konum')}${imgSlot('images.fallback', 'Ersatzbild bei defekten Bildern · Yedek resim')}</div>
<div class="card"><div class="row between wrap"><h2>Galerie · Galeri</h2><button class="btn" id="gAdd">＋ Bild hinzufügen</button></div><p class="muted">Reihenfolge mit ◀ ▶ ändern · Sırayı ◀ ▶ ile değiştir</p><div class="media-grid" id="gal"></div></div>`;
    const g = SITE.gallery || (SITE.gallery = []);
    $('#gal').innerHTML = g.map((u, i) => `<div class="mitem"><img class="thumb" src="${esc(u)}" alt=""><div class="acts"><button class="btn sm" data-gl="${i}">◀</button><button class="btn sm" data-gr="${i}">▶</button><button class="btn sm danger" data-gd="${i}">✕</button></div></div>`).join('');
    $('#gAdd').onclick = async () => { const u = await pickImage(); if (u) { g.push(u); setDirty(); re(); } };
    $$('[data-gl]').forEach(b => b.onclick = () => { const i = +b.dataset.gl; if (i > 0) { [g[i - 1], g[i]] = [g[i], g[i - 1]]; setDirty(); re(); } });
    $$('[data-gr]').forEach(b => b.onclick = () => { const i = +b.dataset.gr; if (i < g.length - 1) { [g[i + 1], g[i]] = [g[i], g[i + 1]]; setDirty(); re(); } });
    $$('[data-gd]').forEach(b => b.onclick = () => { g.splice(+b.dataset.gd, 1); setDirty(); re(); });
    bindFields(m); bindSlots(m, re);
  }

  // ---- Kontakt & Social
  const SOC = ['instagram', 'facebook', 'tiktok', 'youtube', 'whatsapp', 'google', 'web'];
  function renderContact(m) {
    const re = () => renderContact(m);
    const h = SITE.hours || (SITE.hours = { lines: [] });
    const so = SITE.socials || (SITE.socials = []);
    m.innerHTML = `<div class="card"><h2>Kontakt · İletişim</h2><div class="grid2">
${field('contact.phone', 'Telefon (leer = ausblenden)')}${field('contact.whatsapp', 'WhatsApp-Nummer (+49…)')}
${field('contact.email', 'E-Mail (allgemein)', 'email')}${field('contact.reserveEmail', 'E-Mail für Reservierungen', 'email')}</div>
${field('contact.address', 'Adresse')}${field('contact.mapsUrl', 'Google-Maps-Link')}</div>
<div class="card"><h2>Öffnungszeiten · Çalışma saatleri</h2><div class="grid2">${field('hours.badge', 'Kurz (Badge), z.B. 08:30–22 Uhr')}${field('hours.badgeSub', 'Zusatz, z.B. 7 Tage')}</div>
<div id="hl">${(h.lines || []).map((l, i) => `<div class="row gap"><input data-hd="${i}" value="${esc(l.d)}" placeholder="Montag – Freitag"><input data-ht="${i}" value="${esc(l.t)}" placeholder="08:30 – 22:00"><button class="btn sm danger" data-hx="${i}">✕</button></div>`).join('')}</div>
<button class="btn sm" id="hAdd" style="margin-top:8px">＋ Zeile</button></div>
<div class="card"><h2>Bewertung · Puan</h2><div class="grid2">${field('rating.value', 'Note, z.B. 4,7')}${field('rating.count', 'Anzahl, z.B. 90')}${field('rating.source', 'Quelle, z.B. Google')}${field('rating.url', 'Link zu den Bewertungen')}</div></div>
<div class="card"><h2>Social Media</h2><p class="muted">Leerer Link = wird nicht angezeigt · Boş link = gösterilmez</p>
${so.map((s, i) => `<div class="row wrap gap" style="margin-bottom:8px"><select data-st="${i}" style="max-width:150px">${SOC.map(t => `<option ${t === s.type ? 'selected' : ''}>${t}</option>`).join('')}</select><input data-su="${i}" class="grow" value="${esc(s.url)}" placeholder="https://…"><input data-sl="${i}" style="max-width:220px" value="${esc(s.label)}" placeholder="Anzeigename"><button class="btn sm danger" data-sx="${i}">✕</button></div>`).join('')}
<button class="btn sm" id="sAdd">＋ Netzwerk</button></div>`;
    bindFields(m);
    $$('[data-hd]').forEach(e => e.oninput = () => { h.lines[+e.dataset.hd].d = e.value; setDirty(); });
    $$('[data-ht]').forEach(e => e.oninput = () => { h.lines[+e.dataset.ht].t = e.value; setDirty(); });
    $$('[data-hx]').forEach(b => b.onclick = () => { h.lines.splice(+b.dataset.hx, 1); setDirty(); re(); });
    $('#hAdd').onclick = () => { h.lines.push({ d: '', t: '' }); setDirty(); re(); };
    $$('[data-st]').forEach(e => e.onchange = () => { so[+e.dataset.st].type = e.value; setDirty(); });
    $$('[data-su]').forEach(e => e.oninput = () => { so[+e.dataset.su].url = e.value.trim(); setDirty(); });
    $$('[data-sl]').forEach(e => e.oninput = () => { so[+e.dataset.sl].label = e.value; setDirty(); });
    $$('[data-sx]').forEach(b => b.onclick = () => { so.splice(+b.dataset.sx, 1); setDirty(); re(); });
    $('#sAdd').onclick = () => { so.push({ type: 'instagram', url: '', label: '' }); setDirty(); re(); };
  }

  // ---- Videos
  function renderVideos(m) {
    const re = () => renderVideos(m);
    const v = SITE.videos || (SITE.videos = []);
    m.innerHTML = `<div class="card"><h2>Videos</h2><p class="muted">YouTube-, Instagram-Reel-, TikTok-, Facebook-Link einfügen oder ein Video hochladen. Erscheint im Bereich „Videos“.<br>Link yapıştırın veya video yükleyin.</p>
${v.map((x, i) => `<div class="list-item"><div class="body"><label>Titel<input data-vt="${i}" value="${esc(x.title)}"></label><label>Link / URL<input data-vu="${i}" value="${esc(x.url)}"></label>
<div class="row wrap gap"><button class="btn sm" data-vp="${i}">🎬 Hochgeladenes wählen</button><button class="btn sm" data-vup="${i}">↑</button><button class="btn sm danger" data-vx="${i}">✕ Entfernen</button></div>${x.url ? shareButtons(x.url.startsWith('/') ? x.url : x.url, x.title) : ''}</div></div>`).join('')}
<button class="btn primary" id="vAdd">＋ Video</button></div>`;
    $$('[data-vt]').forEach(e => e.oninput = () => { v[+e.dataset.vt].title = e.value; setDirty(); });
    $$('[data-vu]').forEach(e => e.oninput = () => { v[+e.dataset.vu].url = e.value.trim(); setDirty(); });
    $$('[data-vp]').forEach(b => b.onclick = async () => { const u = await pickImage(); if (u) { v[+b.dataset.vp].url = u; setDirty(); re(); } });
    $$('[data-vup]').forEach(b => b.onclick = () => { const i = +b.dataset.vup; if (i > 0) { [v[i - 1], v[i]] = [v[i], v[i - 1]]; setDirty(); re(); } });
    $$('[data-vx]').forEach(b => b.onclick = () => { v.splice(+b.dataset.vx, 1); setDirty(); re(); });
    $('#vAdd').onclick = () => { v.push({ title: '', url: '' }); setDirty(); re(); };
  }

  // ---- Speisekarte
  async function originalMenu() {
    const html = await (await fetch('/index.html', { cache: 'no-store' })).text();
    const m = html.match(/const MI=(\[[\s\S]*?\n\]);/);
    if (!m) throw new Error('Original-Speisekarte nicht gefunden');
    return Function('"use strict";return ' + m[1])();
  }
  function renderMenu(m) {
    const re = () => renderMenu(m);
    const list = SITE.menu;
    const CAT = { coffee: 'Kaffee', food: 'Speisen', pastry: 'Gebäck', other: 'Andere' };
    if (!Array.isArray(list)) {
      m.innerHTML = `<div class="card"><h2>Speisekarte · Menü</h2><p>Zurzeit wird die <b>Original-Speisekarte</b> angezeigt (nur die Bilder sind ersetzt).<br>Şu an orijinal menü gösteriliyor.</p>
<button class="btn primary" id="mStart">✏️ Speisekarte bearbeiten / Menüyü düzenle</button>
<h3 style="margin-top:20px">Ersatzbilder · Yedek resimler</h3><div id="mi"></div></div>`;
      const mi = SITE.menuImages || (SITE.menuImages = {});
      $('#mi').innerHTML = Object.keys(mi).map(k => imgSlot('menuImages.' + k, k)).join('');
      bindSlots(m, re);
      $('#mStart').onclick = async () => {
        try {
          const orig = await originalMenu();
          SITE.menu = orig.map(x => ({ n: x.n, d: x.d, pr: x.pr, c: x.c, img: (SITE.menuImages || {})[x.n.de] || x.img }));
          setDirty(); re();
        } catch (e) { toast('⚠️ ' + e.message, 5000); }
      };
      return;
    }
    m.innerHTML = `<div class="card"><div class="row between wrap"><h2>Speisekarte · Menü (${list.length})</h2><div class="row gap"><button class="btn" id="mAdd">＋ Artikel</button><button class="btn danger" id="mReset">↺ Original</button></div></div>
<p class="muted">Name/Beschreibung: Deutsch ist Pflicht, Türkisch/Englisch/Französisch optional.</p></div>
${list.map((x, i) => `<div class="list-item"><img src="${esc(x.img)}" alt=""><div class="body"><div class="grid2">
<label>Name (DE)<input data-mf="${i}|n.de" value="${esc(x.n && x.n.de)}"></label><label>Preis / Fiyat<input data-mf="${i}|pr" value="${esc(x.pr)}" placeholder="€4.50"></label>
<label>İsim (TR)<input data-mf="${i}|n.tr" value="${esc(x.n && x.n.tr)}"></label><label>Kategorie<select data-mf="${i}|c">${Object.entries(CAT).map(([k, v]) => `<option value="${k}" ${x.c === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div>
<label>Beschreibung (DE)<input data-mf="${i}|d.de" value="${esc(x.d && x.d.de)}"></label><label>Açıklama (TR)<input data-mf="${i}|d.tr" value="${esc(x.d && x.d.tr)}"></label>
<div class="row wrap gap"><button class="btn sm" data-mimg="${i}">🖼 Bild</button><button class="btn sm" data-mup="${i}">↑</button><button class="btn sm danger" data-mx="${i}">✕</button></div></div></div>`).join('')}`;
    $$('[data-mf]').forEach(e => e.addEventListener(e.tagName === 'SELECT' ? 'change' : 'input', () => { const [i, p] = e.dataset.mf.split('|'); set(list[+i], p, e.value); setDirty(); }));
    $$('[data-mimg]').forEach(b => b.onclick = async () => { const u = await pickImage(); if (u) { list[+b.dataset.mimg].img = u; setDirty(); re(); } });
    $$('[data-mup]').forEach(b => b.onclick = () => { const i = +b.dataset.mup; if (i > 0) { [list[i - 1], list[i]] = [list[i], list[i - 1]]; setDirty(); re(); } });
    $$('[data-mx]').forEach(b => b.onclick = () => { if (confirm('Artikel entfernen?')) { list.splice(+b.dataset.mx, 1); setDirty(); re(); } });
    $('#mAdd').onclick = () => { list.push({ n: { de: 'Neu' }, d: { de: '' }, pr: '€', c: 'coffee', img: '/assets/img/tv-027.webp' }); setDirty(); re(); };
    $('#mReset').onclick = () => { if (confirm('Zur Original-Speisekarte zurück? / Orijinal menüye dönülsün mü?')) { SITE.menu = null; setDirty(); re(); } };
  }

  // ---- Bewertungen
  function renderReviews(m) {
    const re = () => renderReviews(m);
    const list = SITE.reviews;
    if (!Array.isArray(list)) {
      m.innerHTML = `<div class="card"><h2>Bewertungen · Yorumlar</h2><p>Zurzeit werden die <b>3 Beispiel-Bewertungen der Original-Seite</b> angezeigt. Bitte durch echte Bewertungen (z.B. von Google) ersetzen.<br>Şu an orijinal sayfadaki 3 örnek yorum görünüyor. Lütfen gerçek yorumlarla değiştirin.</p>
<button class="btn primary" id="rStart">✏️ Eigene Bewertungen eintragen</button></div>`;
      $('#rStart').onclick = () => { SITE.reviews = [{ name: '', text: '', stars: 5, source: 'Google' }]; setDirty(); re(); };
      return;
    }
    m.innerHTML = `<div class="card"><div class="row between wrap"><h2>Bewertungen (${list.length})</h2><div class="row gap"><button class="btn" id="rAdd">＋</button><button class="btn danger" id="rReset">↺ Original</button></div></div></div>
${list.map((r, i) => `<div class="list-item"><div class="body"><div class="grid2"><label>Name<input data-rf="${i}|name" value="${esc(r.name)}"></label><label>Quelle · Jahr<input data-rf="${i}|source" value="${esc(r.source)}" placeholder="Google · 2026"></label></div>
<label>Text<textarea data-rf="${i}|text">${esc(r.text)}</textarea></label><label>Sterne (1–5)<input type="number" min="1" max="5" data-rf="${i}|stars" value="${esc(r.stars || 5)}"></label><button class="btn sm danger" data-rx="${i}">✕</button></div></div>`).join('')}`;
    $$('[data-rf]').forEach(e => e.oninput = () => { const [i, p] = e.dataset.rf.split('|'); list[+i][p] = e.value; setDirty(); });
    $$('[data-rx]').forEach(b => b.onclick = () => { list.splice(+b.dataset.rx, 1); setDirty(); re(); });
    $('#rAdd').onclick = () => { list.push({ name: '', text: '', stars: 5, source: 'Google' }); setDirty(); re(); };
    $('#rReset').onclick = () => { SITE.reviews = null; setDirty(); re(); };
  }

  // ---- Texte & Recht
  function renderTexts(m) {
    m.innerHTML = `<div class="card"><h2>Bereiche ein/aus · Bölümler</h2>
${field('sections.posts', 'Aktuelles / Beiträge', 'checkbox')}${field('sections.videos', 'Videos', 'checkbox')}${field('sections.gallery', 'Galerie', 'checkbox')}${field('sections.hours', 'Öffnungszeiten', 'checkbox')}${field('sections.map', 'Google-Karte (lädt erst nach Klick)', 'checkbox')}${field('sections.follow', 'Folgt uns (Social Media)', 'checkbox')}</div>
<div class="card"><h2>Überschriften · Başlıklar</h2><div class="grid2">${field('texts.postsTitle', 'Aktuelles')}${field('texts.galleryTitle', 'Galerie')}${field('texts.videosTitle', 'Videos')}${field('texts.followTitle', 'Folgt uns')}</div></div>
<div class="card"><h2>Rechtliches · Yasal metinler</h2><p class="muted">HTML erlaubt (&lt;h3&gt;, &lt;p&gt;, &lt;br&gt;). Bitte rechtlich prüfen lassen. · Lütfen hukuken kontrol ettirin.</p>
${field('legal.impressum', 'Impressum', 'textarea')}${field('legal.datenschutz', 'Datenschutz', 'textarea')}${field('legal.agb', 'AGB', 'textarea')}</div>`;
    $$('textarea', m).forEach(t => t.style.minHeight = '220px');
    bindFields(m);
  }

  // ---- Nachrichten
  async function renderMessages(m) {
    await loadMessages();
    const K = { contact: '✉️ Kontakt', order: '🛒 Bestellung/Reservierung', newsletter: '📰 Newsletter', notify: '🔔 Benachrichtigung' };
    const nl = MESSAGES.filter(x => x.kind === 'newsletter').map(x => x.email).filter(Boolean);
    m.innerHTML = `<div class="card"><div class="row between wrap"><h2>Nachrichten · Mesajlar (${MESSAGES.length})</h2>${nl.length ? `<button class="btn" data-copy="${esc([...new Set(nl)].join(', '))}">📋 Newsletter-E-Mails kopieren (${new Set(nl).size})</button>` : ''}</div>
<p class="muted">Alle Formulare der Webseite landen hier. · Sitedeki tüm formlar buraya gelir.</p></div>
${MESSAGES.map(x => `<div class="card msg ${x.is_read ? 'read' : ''}"><div class="row between wrap"><b>${K[x.kind] || x.kind}</b><span class="muted">${new Date(x.created_at).toLocaleString('de-DE')}</span></div>
<div>${esc(x.name || '')} ${x.email ? `· <a href="mailto:${esc(x.email)}">${esc(x.email)}</a>` : ''} ${x.phone ? `· <a href="tel:${esc(x.phone)}">${esc(x.phone)}</a>` : ''}</div><pre>${esc(x.body || '')}</pre>
<div class="row gap" style="margin-top:8px">${x.is_read ? '' : `<button class="btn sm" data-read="${x.id}">✓ Gelesen</button>`}${x.email ? `<a class="btn sm" href="mailto:${esc(x.email)}?subject=${encodeURIComponent('The Visit Coffee Roastery')}">↩ Antworten</a>` : ''}<button class="btn sm danger" data-mdx="${x.id}">🗑</button></div></div>`).join('') || '<p class="muted">Keine Nachrichten.</p>'}`;
    $$('[data-read]').forEach(b => b.onclick = async () => { await api('messages/' + b.dataset.read, { method: 'PUT' }); renderMessages(m); });
    $$('[data-mdx]').forEach(b => b.onclick = async () => { if (!confirm('Nachricht löschen?')) return; await api('messages/' + b.dataset.mdx, { method: 'DELETE' }); renderMessages(m); });
  }

  // ---- Sicherung
  async function renderBackup(m) {
    const b = (await api('backups')).backups;
    m.innerHTML = `<div class="card"><h2>Sicherung · Yedek</h2><p class="muted">Vor jedem Speichern/Löschen wird automatisch eine Sicherung angelegt (letzte 40). Hochgeladene Dateien bleiben in R2 erhalten.<br>Her kaydetme/silmeden önce otomatik yedek alınır.</p>
<div class="row wrap gap"><button class="btn primary" id="bNow">🛟 Jetzt sichern / Şimdi yedekle</button><button class="btn" id="bExp">⬇ Alles exportieren (JSON)</button><label class="btn">⬆ Import (JSON)<input type="file" id="bImp" accept="application/json" hidden></label></div></div>
<div class="card"><h3>Sicherungen (${b.length})</h3>${b.map(x => `<div class="row between wrap" style="border-bottom:1px solid var(--bd);padding:8px 0"><span>${new Date(x.created_at).toLocaleString('de-DE')} · ${esc(x.label)} <span class="muted">(${Math.round(x.size / 1024)} KB)</span></span><span class="row gap"><button class="btn sm" data-bdl="${x.id}">⬇</button><button class="btn sm" data-bres="${x.id}">↺ Wiederherstellen</button></span></div>`).join('') || '<p class="muted">Noch keine.</p>'}</div>`;
    const dl = async (path, name) => { const r = await fetch('/api/admin/' + path, { headers: { authorization: 'Bearer ' + TOKEN } }); const blob = await r.blob(); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
    $('#bNow').onclick = async () => { await api('backups', { method: 'POST', body: { label: 'Manuell' } }); toast('✅ Gesichert'); renderBackup(m); };
    $('#bExp').onclick = () => dl('export', `thevisit-export-${new Date().toISOString().slice(0, 10)}.json`);
    $$('[data-bdl]').forEach(x => x.onclick = () => dl('backups/' + x.dataset.bdl, `thevisit-backup-${x.dataset.bdl}.json`));
    $$('[data-bres]').forEach(x => x.onclick = async () => { if (!confirm('Diesen Stand wiederherstellen? (Der aktuelle Stand wird vorher gesichert)')) return; await api('backups/' + x.dataset.bres + '/restore', { method: 'POST' }); await boot(); toast('✅ Wiederhergestellt'); });
    $('#bImp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const data = JSON.parse(await f.text()); if (!confirm('Import überschreibt Einstellungen und Beiträge. Fortfahren?')) return; await api('import', { method: 'POST', body: data }); await boot(); toast('✅ Importiert'); } catch (err) { toast('⚠️ ' + err.message, 5000); } };
  }

  // ---------- Start ----------
  (async () => {
    try { const s = await (await fetch('/api/admin/status')).json(); if (!s.configured) $('#loginErr').textContent = 'Admin-Passwort ist auf dem Server noch nicht gesetzt.'; } catch (_) { }
    if (TOKEN) { try { await boot(); } catch (_) { logout(); } }
  })();
})();
