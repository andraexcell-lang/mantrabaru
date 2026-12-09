import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const ps = x.split('<w:p>').map((s) => '<w:p>' + s);
// cari paragraf yang memuat Research Gap
for (const p of ps) {
  if (p.includes('Research Gap')) { console.log(p.slice(0, 2600)); console.log('=== END ==='); }
}
