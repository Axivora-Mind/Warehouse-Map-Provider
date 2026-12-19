'use strict';
const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const { root } = require('./helpers');

describe('package files', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

  test('every file named in package.json exists', () => {
    const files = [pkg.main, pkg.types, pkg.bin['warehouse-map-server'], ...Object.values(pkg.exports).flatMap(e => typeof e === 'string' ? [e] : Object.values(e))].filter(f => !f.includes('*'));
    for (const f of files) assert.ok(fs.existsSync(path.join(root, f)), f + ' is missing');
  });
  test('the library loads without a browser and exposes the public API', () => {
    const W = require(path.join(root, 'src', 'warehouse-map.js'));
    assert.equal(typeof W.mount, 'function'); assert.equal(typeof W.level, 'function');
    assert.equal(W.level(0, 8), 'empty'); assert.equal(W.level(2, 8), 'critical'); assert.equal(W.level(3, 10), 'low'); assert.equal(W.level(4, 10), 'half'); assert.equal(W.level(8, 10), 'full');
    assert.equal(Object.keys(W.DEFAULT_SHOW).length, 51);
  });
  test('every show variable is in the TypeScript types', () => {
    const W = require(path.join(root, 'src', 'warehouse-map.js')), dts = fs.readFileSync(path.join(root, 'types', 'index.d.ts'), 'utf8');
    for (const k of Object.keys(W.DEFAULT_SHOW)) assert.ok(dts.includes("'" + k + "'"), k + ' missing in types/index.d.ts');
  });
  test('the data validates (npm run validate)', () => {
    const r = spawnSync(process.execPath, [path.join(root, 'scripts', 'validate.js')], { cwd: root, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stdout + r.stderr);
  });
  test('the designer page and the examples are in the package', () => {
    for (const f of ['designer/index.html', 'examples/node-http/server.js', 'examples/python-fastapi/main.py', 'examples/csharp-minimal-api/Program.cs', 'examples/php/backend.php', 'examples/plain-html/index.html']) assert.ok(fs.existsSync(path.join(root, f)), f + ' is missing');
    assert.ok(fs.readFileSync(path.join(root, 'designer', 'index.html'), 'utf8').includes('WarehouseMap'), 'the designer uses the real library for its map preview');
  });
  test('the documentation: every page in both full languages, the site is built, all pages are in a category', () => {
    const src = fs.readFileSync(path.join(root, 'docs-src', 'content-source.html'), 'utf8'), secs = src.split('<section id="').slice(1);
    assert.ok(secs.length >= 36, secs.length + ' pages');
    for (const s of secs) { const id = s.slice(0, s.indexOf('"')); assert.ok(s.includes('class="en"') && s.includes('class="si"'), id + ' lacks a language'); }
    const gen = JSON.parse(fs.readFileSync(path.join(root, 'docs-src', 'content.generated.json'), 'utf8')), ids = Object.keys(gen.pages), inCat = Object.values(gen.cats).flat();
    assert.deepEqual(ids.slice().sort(), inCat.slice().sort(), 'every page is in exactly one category');
    assert.ok(secs.length === ids.length, 'the generated content is up to date: run  npm run docs:build');
    for (const f of ['docs/index.html', 'docs/app.js', 'docs/app.css']) assert.ok(fs.existsSync(path.join(root, f)), f + ' is missing: run  npm run docs:build');
    for (const id of ids) assert.ok(gen.pages[id].html.en.length > 50 && gen.pages[id].html.si.length > 50, id + ' is empty in a language');
  });

  test('every page has the browser tab icon, and the icon file is a valid SVG', () => {
    const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
    const svg = fs.readFileSync(path.join(root, 'src', 'favicon.svg'), 'utf8'); assert.match(svg, /^<svg[^>]*viewBox/); assert.ok(svg.includes('</svg>'));
    for (const f of ['docs/index.html', 'viewer/index.html', 'viewer/console.html', 'viewer/selftest.html', 'designer/index.html']) {
      const h = fs.readFileSync(path.join(root, f), 'utf8'); assert.match(h, /rel="icon" href="(\.\.\/)?src\/favicon\.svg"/, f + ' has no svg icon'); assert.match(h, /rel="icon" href="(\.\.\/)?src\/favicon\.ico"/, f + ' has no ico icon'); assert.match(h, /rel="apple-touch-icon"/, f); assert.match(h, /name="theme-color"/, f);
    }
    const m = JSON.parse(fs.readFileSync(path.join(root, 'docs', 'site.webmanifest'), 'utf8')); assert.ok(m.icons.some(i => i.type === 'image/png' && i.sizes === '192x192')); assert.ok(m.icons.some(i => i.type === 'image/svg+xml')); assert.equal(m.theme_color, '#1a73e8');
  });
});
