// Pastikan setiap simbol yang diimpor dari '@/server/actions/*' memang diekspor.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dirs = ['src/components', 'src/app', 'src/lib'];
const berkas = [];
(function jalan(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) jalan(p);
    else if (/\.(js|jsx|mjs)$/.test(f.name)) berkas.push(p);
  }
})(path.join(root, 'src'));

const eksporCache = new Map();
function ekspor(mod) {
  if (!eksporCache.has(mod)) {
    const p = path.join(root, 'src', 'server', 'actions', mod + '.js');
    const teks = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
    const nama = new Set();
    for (const m of teks.matchAll(/export\s+(?:async\s+)?(?:function|const|let)\s+([A-Za-z0-9_$]+)/g)) nama.add(m[1]);
    for (const m of teks.matchAll(/export\s*\{([^}]+)\}/g)) for (const s of m[1].split(',')) nama.add(s.trim().split(/\s+as\s+/).pop());
    eksporCache.set(mod, nama);
  }
  return eksporCache.get(mod);
}

let gagal = 0;
for (const f of berkas) {
  const teks = fs.readFileSync(f, 'utf8');
  const re = /import\s+\{([^}]+)\}\s+from\s+['"]@\/server\/actions\/([A-Za-z0-9_]+)['"]/g;
  let m;
  while ((m = re.exec(teks))) {
    const simbol = m[1].split(',').map((s) => s.trim().split(/\s+as\s+/)[0]).filter(Boolean);
    const tersedia = ekspor(m[2]);
    for (const s of simbol) {
      if (!tersedia.has(s)) {
        gagal++;
        console.log(`GAGAL ${path.relative(root, f)}: '${s}' tidak diekspor ${m[2]}.js (tersedia: ${[...tersedia].join(', ') || '—'})`);
      }
    }
  }
}
console.log(gagal ? `${gagal} impor bermasalah` : 'Semua impor server action valid');
process.exitCode = gagal ? 1 : 0;