// Baut das Tailwind-CSS der Seite (statt CDN im Browser) und schreibt den Dateinamen für die Middleware.
// Aufruf:  node tools/css/build.mjs
import { execSync } from 'node:child_process';
import fs from 'node:fs'; import crypto from 'node:crypto'; import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const root = path.resolve(here, '../..');
const tmp = path.join(here, 'out.css');
execSync(`npx -y tailwindcss@3.4.17 -c tailwind.config.cjs -i input.css -o out.css --minify`, { cwd: here, stdio: 'inherit' });
const css = fs.readFileSync(tmp);
const hash = crypto.createHash('sha256').update(css).digest('hex').slice(0, 10);
const dir = path.join(root, 'public/assets/css'); fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (/^site-.*\.css$/.test(f)) fs.unlinkSync(path.join(dir, f));
fs.writeFileSync(path.join(dir, `site-${hash}.css`), css); fs.unlinkSync(tmp);
fs.writeFileSync(path.join(root, 'functions/_lib/assets.js'), `// automatisch erzeugt von tools/css/build.mjs\nexport const SITE_CSS = '/assets/css/site-${hash}.css';\n`);
console.log('CSS:', `site-${hash}.css`, Math.round(css.length / 1024) + ' KB');
