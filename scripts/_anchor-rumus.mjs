import fs from 'node:fs';
const dok = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').replace(/\s+/g, ' ').trim();
const gaya = (p) => { const m = p.match(/w:pStyle w:val="([^"]+)"/); return m ? m[1] : ''; };
let nd = 0;
for (let i = 0; i < paras.length; i += 1) {
  if (!/<w:drawing>/.test(paras[i])) continue;
  nd += 1;
  // cari paragraf teks terdekat sebelum
  let sebelum = '', judul = '';
  for (let j = i - 1; j >= 0; j -= 1) { const t = teks(paras[j]); if (!t) continue; if (!sebelum) sebelum = t; if (gaya(paras[j]) === 'Heading3' || gaya(paras[j]) === 'Heading2') { judul = `${gaya(paras[j])}: ${t}`; break; } }
  let sesudah = '';
  for (let j = i + 1; j < paras.length; j += 1) { const t = teks(paras[j]); if (t) { sesudah = t; break; } }
  console.log(`\n### DRAWING ${nd} (${judul})`);
  console.log('SEBELUM:', sebelum.slice(0, 200));
  console.log('SESUDAH:', sesudah.slice(0, 120));
}
