import fs from 'node:fs';

// Ubah `export const metadata = { title: "<text>" };`
//   → `export const metadata = { title: { absolute: "<text>" } };`
// agar template root ("%s | Mantra Riset") tidak menambah sufiks ganda,
// persis judul live.
const files = [
  'src/app/dashboard/member/page.js',
  'src/app/dashboard/member/proyek/page.js',
  'src/app/dashboard/member/proyek-baru/page.js',
];

for (const f of files) {
  const b = fs.readFileSync(f, 'utf8');
  const re = /export const metadata = \{ title: ("[^\n]*?") \};/;
  if (!re.test(b)) { console.log('LEWAT (pola tak cocok):', f); continue; }
  const out = b.replace(re, 'export const metadata = { title: { absolute: $1 } };');
  fs.writeFileSync(f, out);
  console.log('OK:', f);
}
