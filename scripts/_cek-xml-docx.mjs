// Pemeriksa keseimbangan tag XML sederhana untuk berkas DOCX hasil bangun.
import fs from 'node:fs';
import JSZip from 'jszip';

const berkas = process.argv[2] || 'docs/live-capture/replika-naskah.docx';
const zip = await JSZip.loadAsync(fs.readFileSync(berkas));

function periksa(nama, xml) {
  const tumpukan = [];
  const re = /<(\/?)([A-Za-z_][\w.:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let m; let galat = null;
  while ((m = re.exec(xml))) {
    const [, tutup, tag, , mandiri] = m;
    if (m[0].startsWith('<?') || m[0].startsWith('<!') || tag.startsWith('?')) continue;
    if (mandiri === '/') continue;
    if (tutup === '/') {
      const atas = tumpukan.pop();
      if (atas !== tag) { galat = `</${tag}> menutup <${atas}> (posisi ${m.index}); tumpukan: ${tumpukan.slice(-6).join(' > ')}`; break; }
    } else tumpukan.push(tag);
  }
  console.log(`${nama}: ${galat ? 'RUSAK — ' + galat : tumpukan.length ? 'TIDAK TERTUTUP ' + tumpukan.join(',') : 'OK'}`);
}

for (const nama of Object.keys(zip.files).filter((f) => f.endsWith('.xml') || f.endsWith('.rels'))) {
  periksa(nama, await zip.file(nama).async('string'));
}