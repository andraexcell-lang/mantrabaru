import fs from 'node:fs';
import JSZip from 'jszip';

const live = await JSZip.loadAsync(fs.readFileSync('docs/live-capture/live-word-09dbb143.docx'));
const media = Object.keys(live.files).filter((n) => n.startsWith('word/media/') && !live.files[n].dir);
const sizes = {};
for (const n of media) {
  const b = await live.files[n].async('nodebuffer');
  const key = `${b.length}`;
  sizes[key] = (sizes[key] || 0) + 1;
}
console.log('LIVE media files:', media.length);
console.log('nama:', media.join(', '));
console.log('ukuran unik:', JSON.stringify(sizes));

const dok = await live.file('word/document.xml').async('string');
const ids = [...dok.matchAll(/<a:blip r:embed="(rId\d+)"/g)].map((m) => m[1]);
console.log('blip rId (urut):', ids.join(', '));
const rels = await live.file('word/_rels/document.xml.rels').async('string');
const imgRels = [...rels.matchAll(/Id="(rId\d+)"[^>]*image[^>]*Target="([^"]+)"/g)].map((m) => `${m[1]}=>${m[2]}`);
console.log('relasi gambar:', imgRels.join(', '));
// blip unik
const uniq = [...new Set(ids)];
console.log('blip unik:', uniq.length, uniq.join(', '));
