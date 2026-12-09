// Uji pembangun DOCX naskah replika: tulis berkas + bedah strukturnya.
import fs from 'node:fs';
import JSZip from 'jszip';
import { buildDocxNaskah } from '../src/lib/docx-naskah.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const { buf, ringkas } = await buildDocxNaskah(p);
fs.writeFileSync('docs/live-capture/replika-naskah.docx', buf);
console.log('bitа:', buf.length, 'ringkas:', JSON.stringify(ringkas));

const zip = await JSZip.loadAsync(buf);
console.log('entri:', Object.keys(zip.files).filter((f) => !zip.files[f].dir).join(', '));
const xml = await zip.file('word/document.xml').async('string');
const hit = (re) => (xml.match(re) || []).length;
console.log('w:tbl', hit(/<w:tbl>/g), '| w:p', hit(/<w:p[ >]/g), '| page break', hit(/w:type="page"/g), '| sectPr', hit(/<w:sectPr>/g));
console.log('TOC fld', hit(/TOC \\o/g), '| footerRef', hit(/footerReference/g), '| pgNumType', hit(/pgNumType/g));
const teks = xml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
console.log('panjang teks:', teks.length);
console.log('awal:', teks.slice(0, 400));
console.log('cari DAFTAR PUSTAKA:', teks.indexOf('DAFTAR PUSTAKA'), '| LAMPIRAN:', teks.lastIndexOf('LAMPIRAN'));