// Selaraskan nilai localStorage 'mantra-tema' dengan LIVE: 'gelap' | 'terang' (default terang).
import { readFileSync, writeFileSync } from 'node:fs';

function ganti(berkas, pasangan) {
  let s = readFileSync(berkas, 'utf8');
  let n = 0;
  for (const [a, b] of pasangan) {
    if (!s.includes(a)) { console.log('TIDAK DITEMUKAN di', berkas, '→', a.slice(0, 60)); continue; }
    const c = s.split(a).length - 1;
    s = s.split(a).join(b);
    n += c;
  }
  writeFileSync(berkas, s);
  console.log(berkas, '→', n, 'penggantian');
}

ganti('src/components/TemaToggle.jsx', [
  ["localStorage.setItem('mantra-tema', next ? 'dark' : 'light');",
   "localStorage.setItem('mantra-tema', next ? 'gelap' : 'terang');"],
]);

ganti('src/components/DashShell.jsx', [
  ["localStorage.setItem('mantra-tema', next ? 'dark' : 'light');",
   "localStorage.setItem('mantra-tema', next ? 'gelap' : 'terang');"],
]);

ganti('src/components/SettingsClient.jsx', [
  ["if (t === 'dark') el.classList.add('dark'); else el.classList.remove('dark');",
   "if (t === 'gelap') el.classList.add('dark'); else el.classList.remove('dark');"],
  ["toast(`Tema ${t} diterapkan.`, 'ok');",
   "toast(`Tema ${t === 'gelap' ? 'gelap' : 'terang'} diterapkan.`, 'ok');"],
  ["gantiTema('light')", "gantiTema('terang')"],
  ["gantiTema('dark')", "gantiTema('gelap')"],
]);
