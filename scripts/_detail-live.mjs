import fs from 'node:fs';
const d = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = [...d.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((m) => m[0]);
const teks = (p) => (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
const gaya = (p) => { const m = p.match(/w:pStyle w:val="([^"]+)"/); return m ? m[1] : 'NORMAL'; };
const ringkas = (p) => p.replace(/<w:rFonts[^>]*>/g, '<RF/>').replace(/ w:cs="[^"]*"/g, '').slice(0, 500);
// BAB body heading
console.log('### BAB body heading');
const bab = paras.find((p) => gaya(p) === 'Heading1' && /^BAB IV/.test(teks(p)));
console.log(bab ? ringkas(bab) : '(none)');
// front matter headings + pageBreak
console.log('\n### front matter Heading1 (pageBreakBefore?)');
for (const p of paras) if (gaya(p) === 'Heading1' && p.indexOf('<w:pageBreakBefore/>') >= 0 || (gaya(p) === 'Heading1' && 'KATA PENGANTAR|DAFTAR ISI|ABSTRAK|DAFTAR TABEL|DAFTAR GAMBAR'.split('|').some((x) => teks(p).trim().startsWith(x)))) console.log(`  [${/pageBreakBefore/.test(p) ? 'PB' : '--'}] ${teks(p).trim().slice(0, 40)}`);
// reference paragraph
console.log('\n### reference (DAFTAR PUSTAKA entry)');
const idx = paras.findIndex((p) => teks(p).trim() === 'DAFTAR PUSTAKA' && gaya(p) === 'Heading1');
console.log('idx DAFTAR PUSTAKA heading:', idx);
for (let i = idx + 1; i < idx + 4; i += 1) if (paras[i]) console.log(`  [${gaya(paras[i])}]`, ringkas(paras[i]));
// caption paragraph (Tabel 2.1)
console.log('\n### caption Tabel');
const cap = paras.find((p) => /^Tabel 2\.1/.test(teks(p).trim()));
console.log(cap ? ringkas(cap) : '(none)');
// table para style
console.log('\n### tabel container style');
const tblIdx = paras.findIndex((p) => /<w:tbl>/.test(p));
console.log('tbl para:', tblIdx >= 0 ? gaya(paras[tblIdx]) : 'n/a');
