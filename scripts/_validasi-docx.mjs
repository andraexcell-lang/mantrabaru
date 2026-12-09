// Validasi well-formedness sederhana untuk semua part XML DOCX (LIFO nesting)
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const src = process.argv[2] || 'docs/live-capture/replika-naskah.docx';
const zip = await JSZip.loadAsync(fs.readFileSync(src));

function cek(nama, xml) {
  // token: tag, komentar, pi, cdata
  const re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<!DOCTYPE[^>]*>|<\/?[A-Za-z_][^>]*?\/?>/g;
  const tumpuk = [];
  let m;
  let err = null;
  while ((m = re.exec(xml))) {
    const t = m[0];
    if (t.startsWith('<!--') || t.startsWith('<?') || t.startsWith('<!')) continue;
    const tutup = t.startsWith('</');
    const self = t.endsWith('/>');
    const nm = t.match(/^<\/?([A-Za-z_][\w:.-]*)/)[1];
    if (self) continue;
    if (!tutup) tumpuk.push(nm);
    else {
      const atas = tumpuk.pop();
      if (atas !== nm) { err = `mismatch: </${nm}> vs <${atas}> @${m.index}`; break; }
    }
  }
  if (!err && tumpuk.length) err = `belum tertutup: ${tumpuk.slice(-3).join(',')}`;
  return err;
}

let gagal = 0;
for (const nama of Object.keys(zip.files)) {
  if (zip.files[nama].dir) continue;
  if (!/\.(xml|rels)$/i.test(nama)) continue;
  const xml = await zip.files[nama].async('string');
  const err = cek(nama, xml);
  console.log((err ? 'GAGAL ' : 'OK    ') + nama + (err ? '  => ' + err : ''));
  if (err) gagal += 1;
}
console.log(gagal ? `\n${gagal} part TIDAK valid` : '\nSEMUA PART XML WELL-FORMED');
