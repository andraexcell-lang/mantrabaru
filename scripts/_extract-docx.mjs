// Ekstrak DOCX replika + validasi cepat (well-formedness sederhana + media)
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const src = process.argv[2] || 'docs/live-capture/replika-naskah.docx';
const out = process.argv[3] || 'docs/live-capture/_dxm/rep';
const zip = await JSZip.loadAsync(fs.readFileSync(src));
fs.rmSync(out, { recursive: true, force: true });
const daftar = Object.keys(zip.files);
console.log('ENTRI:', daftar.length);
for (const nama of daftar) {
  if (zip.files[nama].dir) continue;
  const buf = await zip.files[nama].async('nodebuffer');
  const tuju = path.join(out, nama);
  fs.mkdirSync(path.dirname(tuju), { recursive: true });
  fs.writeFileSync(tuju, buf);
}
// Validasi well-formedness dokumen utama (cek tag berpasangan seimbang kasar)
const dok = await zip.file('word/document.xml').async('string');
const buka = (dok.match(/<w:p[ >]/g) || []).length;
const tutup = (dok.match(/<\/w:p>/g) || []).length;
console.log('w:p buka/tutup:', buka, '/', tutup, buka === tutup ? 'SEIMBANG' : 'TIDAK SEIMBANG');
console.log('media:', daftar.filter((n) => n.startsWith('word/media/')));
