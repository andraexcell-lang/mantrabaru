import fs from 'node:fs';

const j = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const s = JSON.stringify(j);
console.log('LIVE capture: math', (s.match(/<math/gi) || []).length, '| mjx', (s.match(/mjx/gi) || []).length, '| katex', (s.match(/katex/gi) || []).length, '| img', (s.match(/<img/gi) || []).length, '| class=', (s.match(/class="/gi) || []).length);

// telusuri seksi/sebagian yang memuat frasa rumus
const cari = (obj, frasa) => {
  const keluar = [];
  const jalan = (o, jalur) => {
    if (o == null) return;
    if (typeof o === 'string') { if (o.includes(frasa)) keluar.push({ jalur, v: o }); return; }
    if (Array.isArray(o)) { o.forEach((x, i) => jalan(x, `${jalur}[${i}]`)); return; }
    if (typeof o === 'object') { for (const k of Object.keys(o)) jalan(o[k], `${jalur}.${k}`); }
  };
  jalan(obj, '$');
  return keluar;
};
const hit = cari(j, 'Pada rumus tersebut, rxy');
console.log('\nseksi berisi frasa rumus:', hit.length);
for (const h of hit.slice(0, 2)) {
  console.log('---', h.jalur, 'len', h.v.length);
  const t = h.v;
  const f = t.match(/<[^>]*>/g) || [];
  console.log('tag count:', f.length);
  const uniq = {};
  f.forEach((x) => { const n = x.match(/^<\/?([a-zA-Z0-9]+)/); if (n) uniq[n[1]] = (uniq[n[1]] || 0) + 1; });
  console.log('tag unik:', JSON.stringify(uniq));
}
