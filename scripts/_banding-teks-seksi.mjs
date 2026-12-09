import fs from 'fs';
const ambil = (f) => {
  const dok = fs.readFileSync(f, 'utf8');
  const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
  const teks = (p) => [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
  const hasil = { 'BAB I': [], 'DAFTAR PUSTAKA': [], LAMPIRAN: [] };
  let kini = '';
  paras.forEach((p) => {
    const g = (/<w:pStyle w:val="([^"]+)"/.exec(p) || [])[1] || 'Normal';
    const t = teks(p);
    if (g === 'Heading1') kini = t.startsWith('BAB I') ? 'BAB I' : t === 'DAFTAR PUSTAKA' ? 'DAFTAR PUSTAKA' : t === 'LAMPIRAN' ? 'LAMPIRAN' : '';
    if (kini) hasil[kini].push({ g, t });
  });
  return hasil;
};
const L = ambil('docs/live-capture/_dxm/live/word/document.xml');
const R = ambil('docs/live-capture/_dxm/rep/word/document.xml');
for (const k of Object.keys(L)) {
  console.log('######## ' + k + '  live=' + L[k].length + ' rep=' + R[k].length);
  const n = Math.max(L[k].length, R[k].length);
  for (let i = 0; i < n; i++) {
    const a = L[k][i], b = R[k][i];
    const ta = a ? a.g + '|' + a.t.slice(0, 70) : '(habis)';
    const tb = b ? b.g + '|' + b.t.slice(0, 70) : '(habis)';
    if (ta !== tb) console.log(String(i).padStart(3) + '  L: ' + ta + '\n     R: ' + tb);
  }
}