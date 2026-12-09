import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/_rels/document.xml.rels', 'utf8');
const R = [...x.matchAll(/<Relationship ([^>]*)\/>/g)].map((m) => m[1]);
console.log('total', R.length);
const jenis = {};
for (const r of R) {
  const t = (r.match(/Type="[^"]*\/([^"/]+)"/) || [, '?'])[1];
  const mode = /TargetMode="External"/.test(r) ? 'EXT' : 'int';
  jenis[t + ':' + mode] = (jenis[t + ':' + mode] || 0) + 1;
}
console.log(JSON.stringify(jenis, null, 1));
console.log('--- 20 pertama ---');
R.slice(0, 20).forEach((r) => console.log(r.replace(/http:\/\/schemas.openxmlformats.org\/officeDocument\/2006\/relationships\//, '…/')));
console.log('--- non-hyperlink, non-image ---');
R.filter((r) => !/hyperlink|image/.test(r)).forEach((r) => console.log(r));
