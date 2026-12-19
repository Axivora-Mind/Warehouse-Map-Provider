#!/usr/bin/env node
// Draws the package icon (same shapes as src/favicon.svg) into real image files, no dependencies:
//   src/favicon-32.png   32 x 32   (tab icon for browsers that do not show SVG icons)
//   src/favicon-192.png  192 x 192 (Android / install icon)
//   src/apple-touch-icon.png 180 x 180 (iPhone home screen)
//   src/favicon.ico      16, 32 and 48 px PNG images in one .ico file (what /favicon.ico serves)
// Run:  node scripts/make-icons.js      (only needed if you change the icon shapes or colours)
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const out = path.join(__dirname, '..', 'src');
const BLUE = [26, 115, 232], WHITE = [255, 255, 255];

/* the icon on a 32 x 32 board: blue rounded square, white house, blue door */
function insideRoundRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false;
  const cx = x < x0 + r ? x0 + r : x > x1 - r ? x1 - r : x, cy = y < y0 + r ? y0 + r : y > y1 - r ? y1 - r : y;
  return (x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r;
}
function insidePoly(x, y, p) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
  return c;
}
const HOUSE = [[7, 14], [16, 8], [25, 14], [25, 24], [7, 24]];
function sample(x, y) {                       // colour at a point of the 32 x 32 board, or null for transparent
  if (!insideRoundRect(x, y, 2, 2, 30, 30, 7)) return null;
  if (x >= 12 && x <= 20 && y >= 17 && y <= 24) return BLUE;
  if (insidePoly(x, y, HOUSE)) return WHITE;
  return BLUE;
}
function render(n) {                          // n x n RGBA, 4 x 4 samples per pixel for smooth edges
  const px = Buffer.alloc(n * n * 4), S = 4;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
      const c = sample((i + (sx + .5) / S) * 32 / n, (j + (sy + .5) / S) * 32 / n);
      if (c) { r += c[0]; g += c[1]; b += c[2]; a++; }
    }
    const o = (j * n + i) * 4, t = S * S;
    px[o] = a ? Math.round(r / a) : 0; px[o + 1] = a ? Math.round(g / a) : 0; px[o + 2] = a ? Math.round(b / a) : 0; px[o + 3] = Math.round(255 * a / t);
  }
  return px;
}

/* a PNG writer */
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = buf => { let c = 0xFFFFFFFF; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type, 'ascii'), data]), crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, crc]); };
function png(n) {
  const px = render(n), raw = Buffer.alloc((n * 4 + 1) * n);
  for (let y = 0; y < n; y++) { raw[y * (n * 4 + 1)] = 0; px.copy(raw, y * (n * 4 + 1) + 1, y * n * 4, (y + 1) * n * 4); }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(n, 0); ihdr.writeUInt32BE(n, 4); ihdr[8] = 8; ihdr[9] = 6;       // 8 bit, RGBA
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
/* an .ico that holds PNG images (every browser since 2010 reads this) */
function ico(sizes) {
  const imgs = sizes.map(png), head = Buffer.alloc(6 + 16 * sizes.length); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
  let off = head.length; sizes.forEach((n, i) => { const e = 6 + 16 * i; head[e] = n >= 256 ? 0 : n; head[e + 1] = n >= 256 ? 0 : n; head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6); head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(off, e + 12); off += imgs[i].length; });
  return Buffer.concat([head, ...imgs]);
}
fs.writeFileSync(path.join(out, 'favicon-32.png'), png(32));
fs.writeFileSync(path.join(out, 'favicon-192.png'), png(192));
fs.writeFileSync(path.join(out, 'apple-touch-icon.png'), png(180));
fs.writeFileSync(path.join(out, 'favicon.ico'), ico([16, 32, 48]));
console.log('icons written to src/: favicon-32.png, favicon-192.png, apple-touch-icon.png, favicon.ico');
