// Pastikan setiap simbol yang diimpor dari '@/lib/*' memang diekspor.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const berkas = [];
(function jalan(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) jalan(p);
    else if (/\.(js|jsx|mjs)$/.test(f.name)) berkas.push(p);
  }
})(path.join(root, 'src'));

const cache = new Map();
function ekspor(lib) {
  if (!cache.has(lib)) {
    const dasar = path.join(root, 'src', 'lib', lib);
    const kandidat = [dasar + '.js', path.join(dasar, 'index.js'), dasar + '.jsx'];
    const p = kandidat.find((x) => fs.existsSync(x));
    const teks = p ? fs.readFileSync(p, 'utf8') : '';
    const nama = new Set();
    for (const m of teks.matchAll(/export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z0-9_$]+)/g)) nama.add(m[1]);
    for (const m of teks.matchAll(/export\s*\{([^}]+)\}/g)) for (const s of m[1].split(',')) nama.add(s.trim().split(/\s+as\s+/).pop());
    for (const m of teks.matchAll(/export\s+default\s+/g)) nama.add('default');
    nama.adalahKosong = !p;
    cache.set(lib, nama);
  }
  return cache.get(lib);
}

let gagal = 0;
for (const f of berkas) {
  const teks = fs.readFileSync(f, 'utf8');
  const re = /import\s+(?:([A-Za-z0-9_$]+)\s*,\s*)?\{([^}]+)\}\s+from\s+['"]@\/lib\/([A-Za-z0-9_/-]+)(?:\.js)?['"]/g;
  let m;
  while ((m = re.exec(teks))) {
    const lib = m[3];
    const simbol = (m[2] || '').split(',').map((s) => s.trim().split(/\s+as\s+/)[0]).filter(Boolean);
    const tersedia = ekspor(lib);
    for (const s of simbol) {
      if (!tersedia.has(s)) {
        gagal++;
        console.log(`GAGAL ${path.relative(root, f)}: '${s}' tidak diekspor lib/${lib}.js (tersedia: ${[...tersedia].join(', ') || '—'})`);
      }
    }
  }
  // default import dari @/lib/*
  const reDefault = /import\s+([A-Za-z0-9_$]+)\s+from\s+['"]@\/lib\/([A-Za-z0-9_/-]+)(?:\.js)?['"]/g;
  while ((m = reDefault.exec(teks))) {
    const lib = m[2];
    const tersedia = ekspor(lib);
    if (!tersedia.has('default') && !tersedia.adalahKosong) {
      gagal++;
      console.log(`GAGAL ${path.relative(root, f)}: impor default dari lib/${lib}.js tanpa export default`);
    }
  }
}
console.log(gagal ? `${gagal} impor bermasalah` : 'Semua impor @/lib valid');
process.exitCode = gagal ? 1 : 0;