// Outline top-level children of <main> of a capture (tag + class + short text).
import fs from 'node:fs';
const file = process.argv[2];
const dep = Number(process.argv[3] || 1);
let h = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/gi, '');
const mm = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
h = mm ? mm[1] : h;
// crude top-level splitter
function cls(tag) { const c = tag.match(/class="([^"]*)"/); return c ? c[1].replace(/\s+/g, ' ').trim().slice(0, 70) : ''; }
function name(tag) { const t = tag.match(/^<([a-zA-Z0-9-]+)/); return t ? t[1] : '?'; }
let depth = 0, i = 0, out = [];
const re = /<(\/?)([a-zA-Z0-9-]+)([^>]*?)(\/?)>/g;
let lastIdx = 0;
let g;
while ((g = re.exec(h))) {
  const raw = g[0];
  const closing = g[1] === '/';
  const selfClose = g[4] === '/';
  if (!closing) {
    if (depth === 0) {
      out.push('  '.repeat(0) + `<${g[2]} class="${cls(raw)}">`);
    } else if (depth < dep) {
      out.push('  '.repeat(depth) + `<${g[2]} class="${cls(raw)}">`);
    }
    if (!selfClose) depth++;
  } else depth--;
  i = re.lastIndex;
}
console.log(out.join('\n'));
