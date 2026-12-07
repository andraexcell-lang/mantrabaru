// Rakit src/app/live-kustom.css dari CSS live asli (potongan kustom, bukan utiliti Tailwind):
//   1) 8159932fab5e9953.css  -> aturan publik (mr-h1/h2/h3, mr-lead, mr-eyebrow, mr-seksi, mr-kaca, mr-muncul, mr-tautan)
//   2) 90bbf863f823be3a.css  -> potongan kustom dashboard (fade-up, mr-ketik, mr-nav-bawah, mr-laci, mr-apung, mr-layar-chat, mr-terpasang)
import fs from 'node:fs';

const dir = 'scripts/live/_css';
const publik = fs.readFileSync(`${dir}/8159932fab5e9953.css`, 'utf8');
const dash = fs.readFileSync(`${dir}/90bbf863f823be3a.css`, 'utf8');

const mulai = dash.indexOf('@keyframes fade-up');
const akhir = dash.indexOf('.marker\\:text-line-kuat');
if (mulai < 0 || akhir < 0 || akhir <= mulai) throw new Error(`batas potongan tidak valid: ${mulai}..${akhir}`);
const potonganDash = dash.slice(mulai, akhir).trim();

const cekSeimbang = (s) => {
  let d = 0;
  for (const c of s) { if (c === '{') d++; else if (c === '}') d--; if (d < 0) return false; }
  return d === 0;
};
if (!cekSeimbang(potonganDash)) throw new Error('kurung potongan dashboard tidak seimbang');
if (!cekSeimbang(publik)) throw new Error('kurung potongan publik tidak seimbang');

const kepala = `/* ============================================================================
   CSS KUSTOM LIVE (disalin apa adanya dari mantrariset.com)
   Sumber: /_next/static/css/8159932fab5e9953.css dan /_next/static/css/90bbf863f823be3a.css
   Tujuan: kelas .mr-* (mr-h1/h2/h3, mr-lead, mr-eyebrow, mr-seksi, mr-kaca, mr-muncul,
   mr-tautan, mr-ketik, mr-apung, mr-laci, mr-bilah-atas, mr-nav-bawah, mr-layar-chat,
   mr-terpasang, ...) punya definisi yang persis sama dengan live.
   Jangan diedit manual: rakit ulang dengan node scripts/live/_rakit-css.mjs
   ============================================================================ */

/* ---------- 1. Publik (8159932fab5e9953.css) ---------- */
`;
fs.writeFileSync('src/app/live-kustom.css', kepala + publik.trim() + '\n\n/* ---------- 2. Dashboard (90bbf863f823be3a.css) ---------- */\n' + potonganDash + '\n');
const hasil = fs.readFileSync('src/app/live-kustom.css', 'utf8');
console.log(`src/app/live-kustom.css ditulis: ${hasil.length} byte (publik ${publik.length}, dashboard ${potonganDash.length})`);