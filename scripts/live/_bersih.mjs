// Bersihkan berkas sementara hasil diagnosa sesi ini. Jalankan: node scripts/live/_bersih.mjs
import fs from 'node:fs';
import path from 'node:path';

const KEEP_LIVE = new Set([
  '_banding-chrome.mjs', '_render-uji.js', '_html2jsx.mjs', '_ppbody.mjs', '_cek-modal.mjs',
  '_peta-ikon.mjs', '_peta-beranda.txt', '_peta-dash.txt', '_body-beranda.txt', '_body-dash.txt',
  // alat baru yang berguna (dipertahankan, tercatat di WORKLOG §7k)
  '_setpresence.mjs', '_setgerbang.mjs', '_cektitle2.mjs', '_gatepotong.mjs',
  // alat fidelity CSS/font + pengukuran (dipertahankan, tercatat di WORKLOG §7l)
  '_cssurl.mjs', '_ambil-mr.mjs', '_letak.mjs', '_potongcss.mjs', '_fontcek.mjs',
  '_rakit-font.mjs', '_rakit-css.mjs', '_cekcss.mjs', '_cek21.mjs', '_liveukur.mjs',
  '_ukur.mjs', '_sampel.mjs', '_scan.mjs', '_pngh.mjs', '_gagal.mjs', '_shot.mjs',
  '_css-urls.txt', '_mr.css',
  // alat fidelity env/DB + ikon (dipertahankan, tercatat di WORKLOG §7m)
  '_hapusikon.mjs', '_sinkrondb.mjs', '_unduhjs.mjs',
]);

const LANGKAH = ['_bersih.mjs'];
let hapus = 0, lewat = 0;
const daftar = [];

const liveDir = path.join('scripts', 'live');
for (const f of fs.readdirSync(liveDir)) {
  if (LANGKAH.includes(f)) continue;
  const st = fs.statSync(path.join(liveDir, f));
  if (!st.isFile()) continue;
  if (!f.startsWith('_')) { lewat++; continue; }  // alat non-underscore: PERTAHANKAN
  if (KEEP_LIVE.has(f)) { lewat++; continue; }
  fs.unlinkSync(path.join(liveDir, f));
  daftar.push('scripts/live/' + f);
  hapus++;
}

for (const f of ['_diff.txt', '_hasil-body.txt', '_hasil-main.txt', '_hasil.txt', '_hasil-presence.txt', '_id-aksi.mjs', '_probe-routes.mjs', '_studio-live.html']) {
  const p = path.join('scripts', f);
  if (fs.existsSync(p)) { fs.unlinkSync(p); daftar.push('scripts/' + f); hapus++; }
}
for (const f of ["'", '({})}', '.server.log', 'server2.log', 'server3.log', 'dev.log', 'launcher.log']) {
  if (fs.existsSync(f)) { fs.unlinkSync(f); daftar.push(f); hapus++; }
}

console.log('dihapus', hapus, '| dipertahankan', lewat);
console.log(daftar.join('\n'));
