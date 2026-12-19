/* Builds the documentation site.
 *   npm run docs:build
 * 1. reads docs-src/content-source.html (every <section id="..."> is one page, written in English and Sinhala),
 * 2. splits it into one HTML string per language  ->  docs-src/content.generated.json
 * 3. bundles the React app (docs-src/app.jsx) with esbuild  ->  docs/app.js, docs/app.css, docs/index.html
 * The finished files in docs/ need no build tool to be viewed. */
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { build } = require('esbuild');

/* ---------- page order and categories (must match docs-src/i18n.js) ---------- */
const CATS = {
  start: ['overview', 'quickstart', 'platforms', 'arch', 'structure'],
  integrate: ['other', 'stacks', 'npm', 'plainjs', 'nodejs', 'php', 'examples'],
  data: ['datalayout', 'live', 'outputs', 'data', 'api'],
  features: ['embed', 'show', 'features', 'navigation', 'warehouses', 'gates', 'roads', 'fleet', 'flow', 'parking', 'stock', 'ui', 'colours'],
  tools: ['designer', 'make'],
  operate: ['server', 'tests', 'faq', 'credits']
};
const catOf = {}; Object.keys(CATS).forEach(c => CATS[c].forEach(p => { catOf[p] = c; }));

/* ---------- keep one language of a bilingual HTML string ---------- */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
function only(html, lang) {
  const toks = html.match(/<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>|[^<]+|</g) || [], out = [];
  let skip = null;
  for (const t of toks) {
    const m = /^<(\/?)([A-Za-z][\w-]*)([^>]*?)(\/?)>$/.exec(t);
    if (skip) {
      if (m && m[2] === skip.tag && !VOID.has(m[2]) && !m[4]) { if (m[1]) { if (--skip.depth === 0) skip = null; } else skip.depth++; }
      continue;
    }
    if (m && !m[1]) {
      const cm = /\sclass="([^"]*)"/.exec(m[3]);
      if (cm) {
        const cls = cm[1].split(/\s+/).filter(Boolean), isEn = cls.includes('en'), isSi = cls.includes('si');
        if (isEn || isSi) {
          if ((isEn && lang !== 'en') || (isSi && lang !== 'si')) { if (!m[4] && !VOID.has(m[2])) skip = { tag: m[2], depth: 1 }; continue; }
          const rest = cls.filter(c => c !== 'en' && c !== 'si').join(' ');
          out.push('<' + m[2] + m[3].replace(cm[0], rest ? ' class="' + rest + '"' : '') + (m[4] ? '/' : '') + '>'); continue;
        }
      }
    }
    out.push(t);
  }
  return out.join('');
}
const text = h => h.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

/* ---------- 1 + 2: content ---------- */
const src = fs.readFileSync(path.join(__dirname, 'content-source.html'), 'utf8');
const pages = {}; let m; const re = /<section id="([^"]+)">([\s\S]*?)<\/section>/g;
while ((m = re.exec(src))) {
  const id = m[1], body = m[2], h2 = /<h2>([\s\S]*?)<\/h2>/.exec(body);
  if (!catOf[id]) throw new Error('page ' + id + ' is not in a category (docs-src/build.js)');
  const inner = body.replace(/<h2>[\s\S]*?<\/h2>/, '');
  const fix = html => html.replace(/href="#([a-z]+)"/g, (a, p) => catOf[p] ? 'href="#/' + catOf[p] + '/' + p + '"' : a);
  pages[id] = { id, cat: catOf[id], title: { en: text(only(h2[1], 'en')), si: text(only(h2[1], 'si')) }, html: { en: fix(only(inner, 'en')), si: fix(only(inner, 'si')) } };
}
Object.keys(catOf).forEach(p => { if (!pages[p]) throw new Error('category lists page ' + p + ' which has no section'); });
/* well-formed? the number of opening and closing div / span / table tags must match in every language */
Object.values(pages).forEach(p => ['en', 'si'].forEach(l => ['div', 'span', 'table', 'ul', 'ol', 'svg', 'pre', 'p'].forEach(t => {
  const o = (p.html[l].match(new RegExp('<' + t + '[\\s>]', 'g')) || []).length, c = (p.html[l].match(new RegExp('</' + t + '>', 'g')) || []).length;
  if (o !== c) throw new Error('page ' + p.id + ' (' + l + '): ' + o + ' <' + t + '> but ' + c + ' </' + t + '>');
})));
fs.writeFileSync(path.join(__dirname, 'content.generated.json'), JSON.stringify({ cats: CATS, pages }));
console.log('content: ' + Object.keys(pages).length + ' pages, ' + Math.round(JSON.stringify(pages).length / 1024) + ' KB');

/* ---------- 3: bundle ---------- */
const oldCss = src.match(/<style>([\s\S]*?)<\/style>/)[1].split('\n');
const dropFrom = [1, 2, 3, 4, 5, 6, 7, 9, 10, 13, 14, 15, 16, 17, 18, 19, 20, 21, 43, 44, 80, 81];     // layout rules of the old single page; the content rules are kept
const contentCss = oldCss.filter((l, i) => !dropFrom.includes(i)).join('\n');
fs.writeFileSync(path.join(__dirname, 'content.generated.css'), '/* generated from content-source.html */\n' + contentCss);
const cssPlugin = { name: 'css-concat', setup(b) { } };
build({
  entryPoints: [path.join(__dirname, 'app.jsx')], bundle: true, minify: true, sourcemap: false, outfile: path.join(root, 'docs', 'app.js'),
  loader: { '.js': 'jsx', '.css': 'css', '.json': 'json' }, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, target: ['es2019'], logLevel: 'warning'
}).then(() => {
  fs.writeFileSync(path.join(root, 'docs', 'index.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Warehouse Map Provider - Documentation</title>
<meta name="description" content="Documentation of the Warehouse Map Provider: an embeddable warehouse map with live vehicles, routes and drive mode.">
<link rel="icon" href="../src/favicon.ico" sizes="32x32">
<link rel="icon" href="../src/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../src/apple-touch-icon.png">
<link rel="mask-icon" href="../src/favicon.svg" color="#1a73e8">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#1a73e8">
<link rel="stylesheet" href="app.css">
</head>
<body>
<div id="root"></div>
<noscript>This documentation needs JavaScript.</noscript>
<script src="app.js"></script>
</body>
</html>
`);
  console.log('docs/app.js ' + Math.round(fs.statSync(path.join(root, 'docs', 'app.js')).size / 1024) + ' KB, docs/app.css ' + Math.round(fs.statSync(path.join(root, 'docs', 'app.css')).size / 1024) + ' KB');
}).catch(e => { console.error(e.message); process.exit(1); });
