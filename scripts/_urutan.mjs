// Dump urutan tag+class+teks (ringkas) dari <main> sebuah capture.
import fs from 'node:fs';
const file = process.argv[2];
const maxEl = Number(process.argv[3] || 400);
let h = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const mm = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
h = mm ? mm[1] : h;
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#160;/g, ' ');
const re = /<(\/?)([a-zA-Z0-9-]+)([^>]*?)(\/?)>|([^<]+)/g;
let depth = 0, n = 0, g;
const out = [];
while ((g = re.exec(h))) {
  if (g[5] !== undefined) {
    const t = dec(g[5]).replace(/\s+/g, ' ').trim();
    if (t) out.push('  '.repeat(depth) + '“' + t.slice(0, 90) + '”');
    continue;
  }
  const [, cl, tag, attrs, self] = g;
  const VOID = ['img', 'br', 'hr', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr'];
  if (cl === '/') { depth = Math.max(0, depth - 1); continue; }
  if (['svg', 'path', 'line', 'polyline', 'polygon', 'circle', 'rect', 'g', 'defs', 'clippath', 'mask'].includes(tag)) { continue; }
  if (n++ > maxEl) break;
  const c = (attrs.match(/class="([^"]*)"/) || [])[1] || '';
  const aria = (attrs.match(/aria-label="([^"]*)"/) || [])[1] || '';
  const ph = (attrs.match(/placeholder="([^"]*)"/) || [])[1] || '';
  out.push('  '.repeat(depth) + '<' + tag + (c ? ' .' + c.replace(/\s+/g, '.').slice(0, 90) : '') + (aria ? ' [' + aria + ']' : '') + (ph ? ' ph:' + ph : '') + '>');
  if (!self && !VOID.includes(tag)) depth++;
}
console.log(out.join('\n'));
