// Audit fitur live mantrariset.com: crawl semua halaman yang bisa dicapai user,
// catat judul, heading, tombol, jumlah tautan. Cookie sesi (opsional) diambil dari
// admin-live-kue.txt (baris 1 cookie, baris 2 user-agent).
// Pakai: node scripts/audit-fitur-live.mjs [maks-halaman]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const LIVE = 'https://mantrariset.com';
const ANON = process.argv.includes('--anon');
const MAKS = Number(process.argv.find((a) => /^\d+$/.test(a)) || 260);

let cookie = '';
let ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
if (!ANON && existsSync('admin-live-kue.txt')) {
  const baris = readFileSync('admin-live-kue.txt', 'utf8').split('\n');
  cookie = (baris[0] || '').trim();
  if (baris[1]) ua = baris[1].trim();
}
const H = { 'user-agent': ua, accept: 'text/html' };
if (cookie) H.cookie = cookie;
console.log(cookie ? 'sesi: MEMBER live (cookie ada)' : 'sesi: anonim (tanpa cookie)');

const teks = (s) => s.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

const norm = (u) => { try { const x = new URL(u, LIVE); if (x.origin !== LIVE) return null; let p = x.pathname; if (p !== '/' && p.endsWith('/')) p = p.slice(0, -1); return p; } catch { return null; } };

const seen = new Set();
const q = ['/', '/dashboard/member'];
const BENIH = ['/login', '/register', '/daftar', '/reset-password', '/tautan-verifikasi', '/onboarding', '/hubungkan', '/coba', '/coba/skripsi', '/panduan', '/asisten', '/word-addin', '/plugin-word', '/blog', '/harga', '/fitur', '/faq', '/tentang', '/kontak', '/privasi', '/syarat', '/refund', '/dashboard', '/dashboard/member/kredit', '/dashboard/member/billing'];
for (const b of BENIH) if (!q.includes(b)) q.push(b);
// Lewati subhalaman kampus (ratusan varian) — hanya indeks pedoman-kampus yang dicatat.
const lewatKampus = (p) => /^\/dashboard\/member\/pedoman-kampus\/[^/]+$/.test(p);
const hasil = [];
const gagal = [];
let dikunjungi = 0;

while (q.length && dikunjungi < MAKS) {
  const p = q.shift();
  if (seen.has(p)) continue;
  if (lewatKampus(p)) { seen.add(p); continue; }
  seen.add(p);
  let r;
  try { r = await fetch(LIVE + p, { headers: H, redirect: 'manual' }); } catch (e) { gagal.push({ p, err: String(e.message || e).slice(0, 80) }); continue; }
  const ct = r.headers.get('content-type') || '';
  if (r.status !== 200 || !ct.includes('text/html')) { hasil.push({ p, status: r.status, loc: r.headers.get('location') || '' }); continue; }
  const html = await r.text();
  dikunjungi++;

  const title = (html.match(/<title[^>]*>([^<]*)/i) || [])[1] || '';
  const headings = [...new Set([...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map((m) => teks(m[1])).filter(Boolean))].slice(0, 20);
  const buttons = [...new Set([...html.matchAll(/<button[^>]*>([\s\S]*?)<\/button>/gi)].map((m) => teks(m[1])).filter((t) => t && t.length <= 60))].slice(0, 45);
  const inputs = [...new Set([...html.matchAll(/<input[^>]*>/gi)].map((m) => (m[0].match(/name="([^"]+)"/) || [])[1]).filter(Boolean))].slice(0, 20);

  hasil.push({ p, status: 200, title: teks(title), headings, buttons, inputs });

  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const np = norm(m[1]);
    if (np && !seen.has(np) && !np.startsWith('/api') && !np.startsWith('/_next')) q.push(np);
  }
}

const ok = hasil.filter((h) => h.status === 200);
writeFileSync(`.tmp-fitur-live-${ANON ? 'anon' : 'member'}.json`, JSON.stringify({ dikunjungi, total: hasil.length, hasil }, null, 1));
console.log(`dikunjungi: ${dikunjungi} | tercatat: ${hasil.length} | gagal: ${gagal.length} | sisa antre: ${q.length}`);

const grup = { publik: [], member: [], lain: [] };
for (const h of ok) {
  const g = h.p.startsWith('/dashboard/member') ? (h.p === '/dashboard/member' || h.p === '/dashboard/member/' ? 'member' : 'member') : (['/login', '/register', '/reset-password', '/tautan-verifikasi', '/onboarding', '/hubungkan'].some((x) => h.p.startsWith(x)) ? 'lain' : h.p.startsWith('/dashboard') ? 'lain' : 'publik');
  grup[g].push(h.p);
}
for (const k of ['publik', 'member', 'lain']) console.log(`\n[${k}] ${grup[k].length} halaman\n${grup[k].sort().join('\n')}`);
