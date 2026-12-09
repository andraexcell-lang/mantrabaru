import fs from 'node:fs';
const F = 'docs/live-capture/live-word-09dbb143-751e-4d62-a514-618c1f349816.html';
const s = fs.readFileSync(F, 'utf8');
console.log('panjang html:', s.length);
const pola = ['docs.mantrariset', 'mantra-word', 'DocEditor', 'DocsAPI', 'documentServerUrl', 'api.js', 'config', 'jwt', 'token'];
for (const p of pola) {
  const idx = [];
  let i = -1;
  while ((i = s.indexOf(p, i + 1)) !== -1) { idx.push(i); if (idx.length > 12) break; }
  console.log('\n### ' + p + ' -> ' + idx.length + ' kemunculan');
  for (const j of idx.slice(0, 6)) console.log('   ...' + s.slice(Math.max(0, j - 160), j + 200).replace(/\s+/g, ' ') + '...');
}
