// Tailwind-Konfiguration = exakt die aus index.html (vorher per CDN im Browser kompiliert)
module.exports = {
  content: ['../../public/index.html', '../../public/cms.js'],
  darkMode: 'class',
  theme: { extend: {
    colors: { br: { DEFAULT: '#1A110A', l: '#3D2E20', ll: '#6B5E52', f: '#2A1F15' }, cr: { DEFAULT: '#FAF6F1', d: '#F0E8DE', m: '#E2D5C5', dp: '#D4C4B0' }, gd: { DEFAULT: '#C9A96E', l: '#DFC89A', d: '#A68B4B', b: '#D4AF37' }, cp: { DEFAULT: '#B87333', l: '#D4944F', d: '#8C5A28' }, tr: { DEFAULT: '#C4725A', l: '#D9917D', d: '#A05A44' }, sg: { DEFAULT: '#7A9E7B', l: '#A3C2A4', d: '#5C7D5D' }, mb: { DEFAULT: '#8B6F4E', l: '#A68B6A', d: '#6B5338' }, dk: { bg: '#0D0B09', sf: '#181410', cd: '#221D17', tx: '#D4C8B8', mt: '#8A7E6E', bd: '#332B22' } },
    fontFamily: { display: ['"Playfair Display"', 'serif'], body: ['"Inter"', 'sans-serif'], elegant: ['"Cormorant Garamond"', 'serif'] },
  } },
};
