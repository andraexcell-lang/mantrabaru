// Uji beranda member persis live (teks & penanda dari docs/live-capture/dashboard__member.html).
const BASE = process.env.BASE || 'http://localhost:3000';
const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const res = await fetch(BASE + '/dashboard/member', { headers: { cookie } });
const h = await res.text();
const bersih = h.replace(/<!-- -->/g, '');
console.log('beranda', res.status, 'len', h.length);
const cek = [
  ['strip Install App (live)', h.includes('Install App Mantra Riset') && h.includes('tanpa Play Store')],
  ['tombol Proyek Baru', h.includes('Proyek Baru')],
  ['kotak tanya AI', h.includes('Tanya AI Mantra Riset, atau ketik / untuk mulai membuat proyek')],
  ['kartu Terakhir dibuat', h.includes('Terakhir dibuat')],
  ['kartu paket + kredit', h.includes('kredit tersisa') && h.includes('Paket &amp; Billing')],
  ['Grup WA', h.includes('Grup WA')],
  ['Mulai buat karya', h.includes('Mulai buat karya')],
  ['6 jenis karya', ['Skripsi', 'Tesis', 'Disertasi', 'Artikel Sinta', 'Artikel Scopus', 'Karil UT'].every((k) => h.includes(k))],
  ['Pedoman Kampus banner', h.includes('Lihat struktur bab')],
  ['Proyek terakhir + tab', h.includes('Proyek terakhir') && h.includes('Semua') && h.includes('Artikel')],
  ['progress bab', /\d+\/\d+ bab/.test(bersih)],
  ['hapus proyek', h.includes('Hapus proyek')],
  ['max-w-5xl (live)', h.includes('max-w-5xl')],
  ['bukan kartu sambutan lama', !h.includes('Selamat datang kembali')],
];
let gagal = 0;
for (const [n, ok] of cek) { console.log((ok ? '✓' : '✗') + ' ' + n); if (!ok) gagal++; }
console.log(gagal === 0 ? 'HASIL: LULUS' : `HASIL: GAGAL (${gagal})`);