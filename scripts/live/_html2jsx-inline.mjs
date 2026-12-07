// Konversi <main> capture live -> JSX replika, SVG tetap inline (gaya page yang ada).
// Pakai: node scripts/live/_html2jsx-inline.mjs <nama> <outfile> [judulLiteral]
import fs from 'node:fs';

const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr']);
const BOOL = new Set(['disabled', 'readonly', 'checked', 'selected', 'required', 'multiple', 'autofocus']);
const ATTR_MAP = {
  class: 'className', tabindex: 'tabIndex', for: 'htmlFor', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', inputmode: 'inputMode', colspan: 'colSpan', rowspan: 'rowSpan',
  datetime: 'dateTime', srcset: 'srcSet', autofocus: 'autoFocus', enctype: 'encType', crossorigin: 'crossOrigin',
  'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin',
  'stroke-dasharray': 'strokeDasharray', 'stroke-dashoffset': 'strokeDashoffset', 'stroke-miterlimit': 'strokeMiterlimit',
  'fill-rule': 'fillRule', 'clip-rule': 'clipRule', 'stop-color': 'stopColor', 'stop-opacity': 'stopOpacity',
  'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'aria-hidden': 'aria-hidden',
};
const DROP = new Set(['data-nimg', 'sizes', 'srcset', 'decoding', 'loading', 'fetchpriority', 'referrerpolicy', 'crossorigin']);
const VALUE_TO_DEFAULT = new Set(['input', 'textarea', 'select', 'option']);
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, '\u00a0');

const nama = process.argv[2];
const outfile = process.argv[3] || ('tmp_gen_' + nama + '_inline.jsx');
const judulArg = process.argv[4];
let html = fs.readFileSync('tmp_' + nama + '.main.html', 'utf8');
html = html.replace(/<!--[\s\S]*?-->/g, '');

function parseAttrs(s) {
  const out = [];
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(s))) out.push([m[1], dec(m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : '')]);
  return out;
}
function tokenize(s) {
  const toks = [];
  const re = /<\/?([a-zA-Z][a-zA-Z0-9:-]*)((?:"[^"]*"|'[^']*'|[^>])*?)>/g;
  let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) toks.push({ t: 'text', v: s.slice(last, m.index) });
    if (m[0].startsWith('</')) toks.push({ t: 'end', name: m[1].toLowerCase() });
    else { const nm = m[1].toLowerCase(); const sc = /\/\s*>$/.test(m[0]) || VOID.has(nm); toks.push({ t: 'start', name: nm, attrs: parseAttrs(m[2]), selfClose: sc }); }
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
function attrsStr(attrs, tag) {
  const out = [];
  for (const [k0, v0] of attrs) {
    const k = k0.toLowerCase();
    if (DROP.has(k)) continue;
    if (BOOL.has(k) && (v0 === '' || v0 === k)) { out.push(ATTR_MAP[k] || k0); continue; }
    if (k === 'style') { out.push('style={{ ' + styleToObj(v0).slice(2) + '}'); continue; }
    let jk = ATTR_MAP[k] || k0;
    let v = v0;
    if (k === 'value' && VALUE_TO_DEFAULT.has(tag)) { jk = 'defaultValue'; }
    if (k === 'checked' && tag === 'input') { jk = 'defaultChecked'; }
    if (k === 'selected' && tag === 'option') { jk = 'defaultSelected'; }
    out.push(jk + '=' + esc(v));
  }
  return out.length ? ' ' + out.join(' ') : '';
}
function serialize(node, ind) {
  const pad = '  '.repeat(ind);
  const out = [];
  for (const ch of node.children) {
    if (ch.t === 'text') {
      if (ch.v.trim() === '' && !/\s{2,}/.test(ch.v)) { if (ch.v) out.push(pad + '{' + esc(ch.v) + '}'); continue; }
      out.push(pad + '{' + esc(ch.v) + '}');
      continue;
    }
    if (ch.t === 'el') {
      const tag = ch.name;
      const isVoid = VOID.has(tag);
      let A = tag;
      if (tag === 'a') {
        const href = (ch.attrs.find((a) => a[0].toLowerCase() === 'href') || [])[1] || '';
        A = href.startsWith('/') && !href.startsWith('//') ? 'Link' : 'a';
      }
      if (isVoid) { out.push(`${pad}<${A}${attrsStr(ch.attrs, tag)} />`); continue; }
      out.push(`${pad}<${A}${attrsStr(ch.attrs, tag)}>`);
      const inner = serialize(ch, ind + 1);
      if (inner) out.push(inner);
      out.push(`${pad}</${A}>`);
    }
  }
  return out.filter(Boolean).join('\n');
}

const tree = build(tokenize(html));
const body = serialize(tree, 2);
const judul = judulArg || nama;
const linkDipakai = /<Link\b/.test(body);
const page = `${linkDipakai ? "import Link from 'next/link';\n" : ''}import ProyekBaruAksi from '@/components/ProyekBaruAksi';

export const dynamic = 'force-dynamic';
export const metadata = { title: { absolute: ${esc(judul)} } };

export default function Page() {
  return (
    <>
    <ProyekBaruAksi />
${body}
    </>
  );
}
`;
fs.writeFileSync(outfile, page);
console.log('ditulis:', outfile, page.length, 'char');
