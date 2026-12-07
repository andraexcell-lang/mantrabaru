// Refresh semua capture LIVE secara fresh (raw fetch ber-cookie) ke docs/live-capture/fresh/.
// Nama berkas & rute mengikuti logika cek-halaman.mjs.
import fs from 'node:fs';
import path from 'node:path';

const SRC = 'docs/live-capture';
const OUT = 'docs/live-capture/fresh';
fs.mkdirSync(OUT, { recursive: true });
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const jar = cookies.map((c) => `${c.name}=${c.value}`).join('; ');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const names = fs.readdirSync(SRC)
  .filter((f) => f.endsWith('.html') && !f.startsWith('mobile__') && !f.startsWith('debug-') && !f.startsWith('_') && f !== 'wa-admin.html')
  .map((f) => f.replace(/\.html$/, ''))
  .filter((n) => !n.startsWith('mobile__'));
names.sort();

const rute = (n) => {
  if (n === 'beranda') return '/';
  if (n === 'login' || n === 'register') return '/dashboard/member';
  if (n === 'unduh__MantraRisetWordSetup.exe') return null; // sama dgn studio c79e...
  if (/^dashboard__member__studio__/.test(n)) return '/dashboard/member/studio/' + n.replace(/^dashboard__member__studio__/, '');
  return '/' + n.replace(/__/g, '/');
};

const only = process.argv.slice(2).find((a) => !a.startsWith('--'));
const daftar = names.filter((n) => !only || n.includes(only));
let ok = 0, skip = 0, err = 0;
for (const n of daftar) {
  const r = rute(n);
  if (!r) { skip++; continue; }
  let sukses = false;
  for (let coba = 1; coba <= 3 && !sukses; coba++) {
    try {
      const res = await fetch('https://mantrariset.com' + r, { headers: { cookie: jar, 'user-agent': UA }, redirect: 'manual', signal: AbortSignal.timeout(35000) });
      const html = await res.text();
      fs.writeFileSync(path.join(OUT, n + '.html'), html);
      ok++;
      sukses = true;
    } catch (e) {
      if (coba === 3) { err++; console.log('ERR', n, e.message); }
    }
  }
}
console.log(`\nselesai: ok=${ok} skip=${skip} err=${err} dari ${daftar.length}`);
