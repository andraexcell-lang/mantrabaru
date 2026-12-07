// Potong markup modal gate secara seimbang (hitung <div ... </div>) lalu simpan ke public/rekaman/studio/<id>.gerbang.html
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'docs', 'live-capture');
const OUT = path.join(process.cwd(), 'public', 'rekaman', 'studio');
const targets = [
  ['8ee249b2-1f79-447c-afc6-97d503e85a24', 'dashboard__member__studio__8ee249b2-1f79-447c-afc6-97d503e85a24.html'],
  ['c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c', 'dashboard__member__studio__c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c.html'],
];

function potongGerbang(html) {
  const i = html.indexOf('Masa langganan berakhir');
  const anchor = html.lastIndexOf('fixed inset-0 z-[60]', i);
  const start = html.lastIndexOf('<div', anchor);
  // hitung kedalaman div dari start
  let depth = 0;
  let j = start;
  const re = /<div\b|<\/div>/g;
  re.lastIndex = start;
  let m;
  while ((m = re.exec(html))) {
    if (m[0] === '<div') depth++;
    else { depth--; if (depth === 0) { j = m.index + '</div>'.length; break; } }
  }
  return html.slice(start, j);
}

for (const [id, f] of targets) {
  const html = fs.readFileSync(path.join(DIR, f), 'utf8');
  const gate = potongGerbang(html);
  const outPath = path.join(OUT, id + '.gerbang.html');
  fs.writeFileSync(outPath, gate, 'utf8');
  console.log('===', id, 'panjang gate:', gate.length);
  console.log(gate.slice(0, 400));
  console.log('...');
  console.log(gate.slice(-400));
  console.log();
}

// index.json TIDAK diubah (dipakai buat-rekaman.mjs sebagai peta ukuran byte).
