// Konversi <main> capture live -> JSX replika (via tokenizer).
// Pakai: node scripts/live/_html2jsx.mjs <nama> [outfile]
import fs from 'node:fs';
import path from 'node:path';

const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr']);
const ATTR_MAP = { class: 'className', tabindex: 'tabIndex', for: 'htmlFor', readonly: 'readOnly', maxlength: 'maxLength', autocomplete: 'autoComplete', inputmode: 'inputMode', colspan: 'colSpan', rowspan: 'rowSpan', datetime: 'dateTime', srcset: 'srcSet' };
const DROP = new Set(['data-nimg', 'sizes', 'srcset', 'decoding', 'loading', 'fetchpriority', 'referrerpolicy', 'crossorigin']);
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, '\u00a0');

const JUDUL = JSON.parse(fs.readFileSync('scripts/live/_judul.json', 'utf8'));
const nama = process.argv[2];
const judul = JUDUL[nama] || process.argv[4] || nama;
const outfile = process.argv[3] || ('tmp_gen_' + nama + '.jsx');
const INTERAKSI = process.argv.includes('--interaksi');
const JAWABAN = JSON.parse(fs.readFileSync('scripts/live/_jawaban-faq.json', 'utf8'));
const DATA_FAQ = [];
const attrVal = (el, k) => {
  const a = el.attrs.find((x) => x[0].toLowerCase() === k);
  return a ? a[1] : undefined;
};
const teksTombol = (el) =>
  el.children
    .filter((c) => c.t === 'text')
    .map((c) => c.v.split(IKON).filter((_, i) => i % 2 === 0).join(''))
    .join('');
const isAkordeon = (el) => {
  if (!el || el.t !== 'el' || el.name !== 'div') return false;
  if (attrVal(el, 'data-orientation') !== 'vertical') return false;
  const item = el.children.filter((c) => c.t === 'el');
  if (!item.length) return false;
  return item.every((it) => {
    if (attrVal(it, 'data-state') === undefined) return false;
    const h3 = it.children.find((c) => c.t === 'el' && c.name === 'h3');
    if (!h3) return false;
    const btn = h3.children.find((c) => c.t === 'el' && c.name === 'button');
    if (!btn) return false;
    return btn.children.some((c) => c.t === 'text' && c.v.includes(IKON) && c.v.includes('"plus"'));
  });
};
const daftarTanya = (el) =>
  el.children
    .filter((c) => c.t === 'el')
    .map((it) => {
      const h3 = it.children.find((c) => c.t === 'el' && c.name === 'h3');
      const btn = h3 && h3.children.find((c) => c.t === 'el' && c.name === 'button');
      return btn ? teksTombol(btn).trim() : '';
    });
let html = fs.readFileSync('tmp_' + nama + '.main.html', 'utf8');
// ganti <svg>..</svg> / <svg/> jadi placeholder
const IKON = '\u0003';
html = html.replace(/<svg\b[\s\S]*?<\/svg>|<svg\b[^>]*\/>/g, (whole) => {
  const cls = (whole.match(/class="([^"]*)"/) || [, ''])[1];
  const nm = (cls.match(/lucide-([a-z0-9-]+)/) || [, ''])[1];
  const rest = cls.split(/\s+/).filter((c) => c && c !== 'lucide' && c !== 'lucide-' + nm).join(' ');
  return IKON + JSON.stringify({ nm, rest }) + IKON;
});

function parseAttrs(s) {
  const out = [];
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(s))) out.push([m[1], dec(m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : '')]);
  return out;
}
function tokenize(s) {
  const toks = [];
  const re = /<!--([\s\S]*?)-->|<\/?([a-zA-Z][a-zA-Z0-9:-]*)((?:"[^"]*"|'[^']*'|[^>])*?)>/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) toks.push({ t: 'text', v: s.slice(last, m.index) });
    if (m[1] !== undefined) toks.push({ t: 'cmt' });
    else if (m[0].startsWith('</')) toks.push({ t: 'end', name: m[2].toLowerCase() });
    else { const nm = m[2].toLowerCase(); const sc = /\/\s*>$/.test(m[0]) || VOID.has(nm); toks.push({ t: 'start', name: nm, attrs: parseAttrs(m[3]), selfClose: sc }); }
    last = re.lastIndex;
  }
  if (last < s.length) toks.push({ t: 'text', v: s.slice(last) });
  return toks;
}
function build(toks) {
  const root = { t: 'el', name: '#root', attrs: [], children: [] };
  const stack = [root];
  for (const tk of toks) {
    const top = stack[stack.length - 1];
    if (tk.t === 'text') top.children.push({ t: 'text', v: dec(tk.v) });
    else if (tk.t === 'cmt') top.children.push({ t: 'cmt' });
    else if (tk.t === 'start') { const el = { t: 'el', name: tk.name, attrs: tk.attrs, children: [] }; top.children.push(el); if (!tk.selfClose) stack.push(el); }
    else if (tk.t === 'end') { if (stack.length > 1 && stack[stack.length - 1].name === tk.name) stack.pop(); }
  }
  return root;
}

const esc = (s) => JSON.stringify(s);
function styleToObj(v) {
  const parts = v.split(';').map((x) => x.trim()).filter(Boolean).map((kv) => {
    const i = kv.indexOf(':');
    const k = kv.slice(0, i).trim();
    const val = kv.slice(i + 1).trim();
    let key = k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (!/^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key)) key = esc(key);
    return key + ': ' + esc(val);
  });
  return '{ ' + parts.join(', ') + ' }';
}
function attrsStr(attrs) {
  const out = [];
  for (const [k0, v0] of attrs) {
    const k = k0.toLowerCase();
    if (DROP.has(k)) continue;
    if (k === 'style') { out.push('style={{ ' + styleToObj(v0).slice(2) + '}'); continue; }
    const jk = ATTR_MAP[k] || k0;
    out.push(jk + '=' + esc(v0));
  }
  return out.length ? ' ' + out.join(' ') : '';
}
function serialize(node, ind) {
  const pad = '  '.repeat(ind);
  const out = [];
  for (const ch of node.children) {
    if (ch.t === 'cmt') continue;
    if (ch.t === 'raw') { out.push(pad + ch.v); continue; }
    if (ch.t === 'text') {
      // pecah placeholder ikon
      const segs = ch.v.split(IKON);
      for (let i = 0; i < segs.length; i++) {
        if (i % 2 === 1) { const { nm, rest } = JSON.parse(segs[i]); out.push(`${pad}<Ikon nama=${esc(nm)} className=${esc(rest)} />`); }
        else if (segs[i].trim() !== '') out.push(`${pad}{${esc(segs[i])}}`);
      }
      continue;
    }
    if (ch.t === 'el') {
      if (isAkordeon(ch)) {
        const tanya = daftarTanya(ch);
        const namaData = 'FAQ_' + String.fromCharCode(65 + DATA_FAQ.length);
        DATA_FAQ.push({ namaData, tanya });
        out.push(`${pad}<AkordeonRiset className=${esc(attrVal(ch, 'class') || '')} items={${namaData}} />`);
        continue;
      }
      const tag = ch.name;
      const isVoid = VOID.has(tag);
      let A = tag;
      if (tag === 'a') {
        const href = (ch.attrs.find((a) => a[0].toLowerCase() === 'href') || [])[1] || '';
        A = href.startsWith('/') && !href.startsWith('//') ? 'Link' : 'a';
      }
      if (isVoid) { out.push(`${pad}<${A}${attrsStr(ch.attrs)} />`); continue; }
      out.push(`${pad}<${A}${attrsStr(ch.attrs)}>`);
      out.push(serialize(ch, ind + 1));
      out.push(`${pad}</${A}>`);
    }
  }
  return out.filter(Boolean).join('\n');
}

const tree = build(tokenize(html));
const topEls = tree.children.filter((c) => c.t === 'el');
const topCmt = tree.children.some((c) => c.t === 'cmt');
const single = topEls.length === 1 && !topCmt ? topEls[0] : null;
let body;
let wrapOpen = '    <>', wrapClose = '    </>';
if (single) {
  // satu elemen root: render langsung tanpa fragment
  const akar = INTERAKSI
    ? { ...single, children: [{ t: 'raw', v: '<InteraksiPublik />' }, ...single.children] }
    : single;
  body = serialize({ children: [akar] }, 2);
  wrapOpen = ''; wrapClose = '';
} else {
  if (INTERAKSI) tree.children.unshift({ t: 'raw', v: '<InteraksiPublik />' });
  body = serialize(tree, 3);
}
const impor = ["import Link from 'next/link';", "import Ikon from '@/components/Ikon';"];
if (DATA_FAQ.length) impor.push("import AkordeonRiset from '@/components/AkordeonRiset';");
if (INTERAKSI) impor.push("import InteraksiPublik from '@/components/InteraksiPublik';");
const konstanta = DATA_FAQ.map((d) => {
  const baris = d.tanya.map((q) => `  { q: ${esc(q)}, a: ${esc(JAWABAN[q] !== undefined ? JAWABAN[q] : '')} },`);
  return `const ${d.namaData} = [\n${baris.join('\n')}\n];`;
});
const page = `${impor.join('\n')}

export const metadata = { title: ${esc(judul)} };
${konstanta.length ? '\n' + konstanta.join('\n\n') + '\n' : ''}
export default function Page() {
  return (
${wrapOpen}
${body}
${wrapClose}
  );
}
`;
fs.writeFileSync(outfile, page);
console.log('ditulis:', outfile, page.length, 'char');
