// Uji: layout member sudah tidak punya header desktop (persis live) + logo & bar mobile live.
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login', r.status, '| cookie:', !!cookie);

const res = await fetch(BASE + '/dashboard/member', { headers: { cookie } });
const html = await res.text();
console.log('dashboard', res.status, 'len', html.length);
const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '(tak ada)';
console.log('title:', title);

const ada = (s) => html.includes(s);

// Komponen apung WhatsAppBubble & InfoUpdateModal adalah client component (null saat SSR).
// Uji otomatis tanpa browser: kumpulkan seluruh chunk JS yang dirujuk halaman, lalu cari
// tanda khasnya di dalam bundel (pesan tombol WhatsApp & tombol "Mengerti" modal info).
const srcs = [...new Set([...html.matchAll(/\/_next\/static\/chunks\/[^"'\\\s]+?\.js/g)].map((m) => m[0]))];
let waChunk = false, modalChunk = false;
for (const s of srcs) {
  try {
    const t = await (await fetch(BASE + s)).text();
    if (t.includes('Chat admin via WhatsApp')) waChunk = true;
    if (t.includes('mantra_info_update_seen')) modalChunk = true;
  } catch {}
}
console.log('chunk JS dirujuk:', srcs.length, '| bundel WhatsApp:', waChunk, '| bundel Info Update:', modalChunk);
const cek = [
  ['bar mobile mr-bilah-atas', ada('mr-bilah-atas')],
  ['placeholder cari fitur (harus TIDAK ada)', !ada('Cari fitur')],
  ['logo-mantra.svg dipakai', ada('/logo-mantra.svg')],
  ['badge kredit ke /billing', ada('/dashboard/member/billing')],
  ['tombol Menu (aria-label)', ada('aria-label="Menu"')],
  ['sidebar 260px (mr-laci)', ada('mr-laci')],
  ['tombol Sembunyikan menu', ada('Sembunyikan menu')],
  ['Install App Mantra Riset', ada('Install App Mantra Riset')],
  ['tombol apung Buka asisten', ada('aria-label="Buka asisten"')],
  // WhatsAppBubble & InfoUpdateModal adalah client component (render null saat SSR), jadi diuji
  // dari bundel JS yang dirujuk halaman (uji DOM lengkapnya: scripts/cek-apung.mjs).
  ['bundel memuat WhatsAppBubble', waChunk],
  ['bundel memuat InfoUpdateModal', modalChunk],
];
let gagal = 0;
for (const [nama, ok] of cek) { console.log((ok ? '✓' : '✗') + ' ' + nama); if (!ok) gagal++; }

const logo = await fetch(BASE + '/logo-mantra.svg');
console.log('logo-mantra.svg', logo.status, logo.headers.get('content-type'), (await logo.text()).length, 'char');

console.log(gagal === 0 ? 'HASIL: LULUS' : `HASIL: GAGAL (${gagal})`);
