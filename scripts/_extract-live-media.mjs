import fs from 'node:fs';
import JSZip from 'jszip';

const live = await JSZip.loadAsync(fs.readFileSync('docs/live-capture/live-word-09dbb143.docx'));
const out = 'docs/live-capture/_dxm/live-media';
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const dok = await live.file('word/document.xml').async('string');
const rels = await live.file('word/_rels/document.xml.rels').async('string');
const mapR = {};
for (const m of rels.matchAll(/Id="(rId\d+)"[^>]*Target="(media\/[^"]+)"/g)) mapR[m[1]] = m[2];
const order = [];
for (const m of dok.matchAll(/<a:blip r:embed="(rId\d+)"/g)) order.push(mapR[m[1]]);
let i = 0;
for (const nama of order) {
  i += 1;
  const b = await live.file('word/' + nama).async('nodebuffer');
  const ext = nama.split('.').pop();
  const f = `${out}/img${String(i).padStart(2, '0')}.${ext}`;
  fs.writeFileSync(f, b);
  // cari konteks caption di sekitar blip
  console.log(`${String(i).padStart(2, '0')} ${nama} (${b.length} b)`);
}
