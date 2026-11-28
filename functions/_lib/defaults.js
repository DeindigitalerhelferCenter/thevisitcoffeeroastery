// Standardinhalte – gelten, solange im Admin nichts anderes gespeichert ist.
// Quellen: Original-Webseite, Sponsor-Fotos, Google-Maps-Screenshot (4,7 · 90 Bewertungen,
// Öffnungszeiten Mo–Fr 08:30–22:00, Sa–So 09:30–22:00), Plakate vom 28.11.2026.
const A = id => `/assets/img/${id}.webp`;
const MAPS = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('The Visit Coffee Roastery, Hallesches Ufer 40, 10963 Berlin');

export const DEFAULT_SITE = {
  brand: { logo: '/assets/logo.webp', name: 'The Visit Coffee Roastery' },
  seo: {
    title: 'The Visit Coffee Roastery | Berlin-Kreuzberg',
    description: 'Handgerösteter Specialty Coffee, Frühstück, Mittag & Weinbar in der Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg.',
    ogImage: '/assets/og.jpg',
  },
  contact: {
    phone: '',
    email: 'info@thevisitcoffee.de',
    reserveEmail: 'gizem@visit-coffee.com',
    whatsapp: '',
    address: 'Die Macherei (M40), Hallesches Ufer 40, 10963 Berlin-Kreuzberg',
    mapsUrl: MAPS,
  },
  hours: {
    badge: '08:30–22 Uhr',
    badgeSub: '7 Tage',
    lines: [
      { d: 'Montag – Freitag', t: '08:30 – 22:00' },
      { d: 'Samstag – Sonntag', t: '09:30 – 22:00' },
    ],
  },
  rating: { value: '4,7', count: '90', source: 'Google', url: MAPS },
  socials: [
    { type: 'instagram', url: 'https://www.instagram.com/thevisitcoffeeroastery/', label: '@thevisitcoffeeroastery' },
    { type: 'google', url: MAPS, label: 'Google Maps' },
    { type: 'facebook', url: '', label: '' },
    { type: 'tiktok', url: '', label: '' },
    { type: 'youtube', url: '', label: '' },
    { type: 'whatsapp', url: '', label: '' },
  ],
  images: {
    // 5 Slider-Bilder (Reihenfolge wie im Original; Bild 5 war defekt)
    hero: [A('web-0d26cb5b'), A('web-7ff9acfc'), A('web-9e9e5d60'), A('web-8682f8b4'), A('tv-043')],
    about: '',          // leer = Originalbild behalten
    location: A('web-9e9e5d60'),
    fallback: A('tv-027'),
    process: {},        // { "Röstprofil": url, ... } (alt-Text des Bildes)
  },
  // Ersatzbilder für Speisekarten-Einträge (deutscher Name -> Bild-URL); leer = Original
  menuImages: {
    'Banana Bread': A('tv-017'),
    'Croissant': A('tv-012'),
    'Cheesecake': A('tv-025'),
  },
  menu: null,           // null = Original-Speisekarte; sonst Liste [{n,d,pr,c,img}]
  reviews: null,        // null = Original-Bewertungen; sonst Liste [{name,text,stars,source}]
  gallery: [
    A('tv-001'), A('tv-015'), A('tv-024'), A('tv-002'), A('tv-012'), A('tv-013'), A('tv-014'),
    A('tv-016'), A('tv-017'), A('tv-018'), A('tv-019'), A('tv-020'), A('tv-022'), A('tv-023'),
    A('tv-025'), A('tv-027'), A('tv-011'), A('tv-043'),
  ],
  videos: [],           // [{title, url}] – YouTube, Instagram, TikTok oder /media/... (mp4)
  sections: { posts: true, gallery: true, videos: true, map: true, follow: true, hours: true },
  texts: {
    postsTitle: 'Aktuelles & Events',
    galleryTitle: 'Einblicke',
    videosTitle: 'Videos',
    followTitle: 'Folgt uns',
    locationButton: 'Öffnungszeiten & Route',
  },
  legal: {
    impressum: `<h3>Angaben gemäß § 5 DDG</h3>
<p>The Visit Macherei GmbH<br>Sponholzstr. 7<br>12159 Berlin</p>
<p>Betrieb: Die Macherei (M40), Hallesches Ufer 40, 10963 Berlin</p>
<p>Handelsregister: HRB 282937 B<br>Registergericht: Amtsgericht Charlottenburg</p>
<p>Vertreten durch die Geschäftsführerin: Gizem Buse Bakıcı</p>
<h3>Kontakt</h3>
<p>E-Mail: info@thevisitcoffee.de</p>
<h3>Verbraucherstreitbeilegung</h3>
<p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`,
    datenschutz: `<h3>1. Verantwortlicher</h3>
<p>The Visit Macherei GmbH, Sponholzstr. 7, 12159 Berlin, E-Mail: info@thevisitcoffee.de</p>
<h3>2. Hosting</h3>
<p>Diese Website wird bei Cloudflare, Inc. gehostet. Beim Aufruf werden technisch notwendige Daten (z.&nbsp;B. IP-Adresse, Zeitpunkt, aufgerufene Seite) verarbeitet, um die Seite sicher auszuliefern (Art. 6 Abs. 1 lit. f DSGVO).</p>
<h3>3. Kontakt-, Bestell- und Newsletter-Formular</h3>
<p>Wenn Sie uns über ein Formular schreiben, speichern wir Ihre Angaben (Name, E-Mail, Nachricht) zur Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die Daten werden gelöscht, sobald sie nicht mehr benötigt werden.</p>
<h3>4. Externe Inhalte</h3>
<p>Schriften (Google Fonts), Symbole und Videos (z.&nbsp;B. YouTube, Instagram) werden von externen Servern geladen. Dabei kann Ihre IP-Adresse an diese Anbieter übertragen werden.</p>
<h3>5. Lokaler Speicher</h3>
<p>Wir speichern nur Ihre Einstellung für helles/dunkles Design in Ihrem Browser. Es werden keine Tracking-Cookies verwendet.</p>
<h3>6. Ihre Rechte</h3>
<p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Aufsichtsbehörde (z.&nbsp;B. Berliner Beauftragte für Datenschutz und Informationsfreiheit).</p>`,
    agb: '<p>Es gelten die gesetzlichen Bestimmungen. Preise inkl. MwSt. Änderungen und Irrtümer vorbehalten.</p>',
  },
};

export const DEFAULT_POSTS = [
  {
    id: 'seed-dinner-2026-12-11',
    title: 'Biz Bize Dinner Event',
    body: '4-Gänge-Menü · Welcome Drink · Live-Musik · 55 € pro Person',
    image: A('neu-006'),
    event_date: 'Freitag, 11.12.2026 · 20:00 Uhr',
    link_url: 'mailto:gizem@visit-coffee.com?subject=' + encodeURIComponent('Reservierung Biz Bize Dinner Event 11.12.2026'),
    link_label: 'Jetzt reservieren',
    pinned: true,
    show_until: '2026-12-11',
  },
  { id: 'seed-fruehstueck', title: 'Ihr Morgen bei uns', body: 'Frühstücksbowls, frische Brötchen und Specialty Coffee – jeden Tag in Kreuzberg.', image: A('neu-027') },
  { id: 'seed-kaffee', title: 'Kaffee, der bleibt', body: 'Handgerösteter Specialty Coffee aus unserer eigenen Rösterei.', image: A('neu-030') },
  { id: 'seed-finde-uns', title: 'Finde uns in Kreuzberg', body: 'Die Macherei (M40) · Hallesches Ufer 40 · 10963 Berlin', image: A('neu-038'), link_url: MAPS, link_label: 'Route planen' },
];
