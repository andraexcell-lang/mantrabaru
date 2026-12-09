import fs from 'node:fs';
import JSZip from 'jszip';

const buf = fs.readFileSync('docs/live-capture/live-word-09dbb143.docx');
const zip = await JSZip.loadAsync(buf);
console.log('ENTRI:');
Object.keys(zip.files).forEach((k) => console.log('  ', k, zip.files[k]._data ? zip.files[k]._data.uncompressedSize : ''));

const doc = await zip.file('word/document.xml').async('string');
console.log('\npanjang document.xml:', doc.length);
const hit = (re) => (doc.match(re) || []).length;
console.log('w:tbl          :', hit(/<w:tbl>/g));
console.log('w:p (paragraf) :', hit(/<w:p[ >]/g));
console.log('page break     :', hit(/w:br w:type="page"/g));
console.log('sectPr         :', hit(/<w:sectPr/g));
console.log('w:pStyle       :', hit(/w:pStyle/g));
const styles = {};
for (const m of doc.matchAll(/<w:pStyle w:val="([^"]+)"/g)) styles[m[1]] = (styles[m[1]] || 0) + 1;
console.log('pStyle dipakai :', JSON.stringify(styles));
const fonts = new Set([...doc.matchAll(/w:ascii="([^"]+)"/g)].map((m) => m[1]));
console.log('font           :', [...fonts].join(', '));
const sz = new Set([...doc.matchAll(/<w:sz w:val="(\d+)"/g)].map((m) => m[1]));
console.log('ukuran (half-pt):', [...sz].join(', '));
console.log('\n--- 1500 char awal document.xml ---');
console.log(doc.slice(0, 1500));

// daftar teks 40 paragraf pertama
const teks = [...doc.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((m) => m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
console.log('\njumlah w:t:', teks.length);
console.log('60 teks pertama:');
teks.slice(0, 60).forEach((t, i) => console.log('  ', i, JSON.stringify(t.slice(0, 100))));

// styles.xml
const st = zip.file('word/styles.xml') ? await zip.file('word/styles.xml').async('string') : '';
const ids = [...st.matchAll(/w:styleId="([^"]+)"/g)].map((m) => m[1]);
console.log('\nstyleId di styles.xml:', ids.join(', '));
