// Dump paragraf DAFTAR PUSTAKA dari live & replika document.xml, bandingkan
import fs from 'fs';

const baca = (f) => {
  const xml = fs.readFileSync(f, 'utf8');
  const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);
  return ps.map((p) => {
    const st = (p.match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';
    const t = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
    return { st, t };
  });
};

const live = baca('docs/live-capture/_dxm/live/word/document.xml');
const rep = baca(process.argv[2] || 'docs/live-capture/_dxm/rep/word/document.xml');

const ambil = (arr) => {
  let start = -1;
  for (let i = 0; i < arr.length; i++) {
    const t = arr[i].t.trim();
    if (/^DAFTAR PUSTAKA$/i.test(t) && arr[i].st === 'Heading1') start = i;
  }
  if (start < 0) {
    for (let i = 0; i < arr.length; i++) {
      if (/^DAFTAR PUSTAKA$/i.test(arr[i].t.trim())) start = i;
    }
  }
  return arr.slice(start + 1);
};
const L = ambil(live);
const R = ambil(rep);
console.log('live ref count:', L.length, ' rep ref count:', R.length);
const out = [];
const n = Math.max(L.length, R.length);
for (let i = 0; i < n; i++) {
  const l = L[i] ? L[i].t : '(HABIS)';
  const r = R[i] ? R[i].t : '(HABIS)';
  if (l !== r) {
    out.push('--- idx ' + i + '  [live st=' + (L[i] && L[i].st) + '][rep st=' + (R[i] && R[i].st) + ']');
    out.push('  L: ' + l.slice(0, 260));
    out.push('  R: ' + r.slice(0, 260));
  }
}
fs.writeFileSync('docs/live-capture/_diff-ref.txt', out.join('\n'), 'utf8');
console.log('jumlah beda:', out.length / 3, '-> docs/live-capture/_diff-ref.txt');
console.log(out.slice(0, 30).join('\n'));
console.log('=== SELESAI ===');
