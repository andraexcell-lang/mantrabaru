// Cek halaman admin /dashboard/admin/ai sebagai admin + pastikan tidak ada kunci bocor.
const B = 'http://localhost:3000';
const r = await fetch(B + '/api/auth/callback/credentials', {
  method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'andraexcell@gmail.com', password: '321palembang', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
});
const cookie = (r.headers.getSetCookie() || []).map((x) => x.split(';')[0]).join('; ');
const h = await (await fetch(B + '/dashboard/admin/ai', { headers: { Cookie: cookie } })).text();

const pola = /.{50}(sk-[A-Za-z0-9]|AIza[A-Za-z0-9]|gsk_[A-Za-z0-9]).{0,24}/g;
const cocok = h.match(pola) || [];
console.log('panjang HTML:', h.length);
console.log('jumlah match kunci-palsu:', cocok.length);
cocok.slice(0, 8).forEach((x) => console.log('  …', x.replace(/\s+/g, ' ')));
console.log('label penting:', ['Mesin AI', 'Uji sambungan', 'Aktifkan AI', 'Cari & simpan', 'Suhu', 'Max token'].map((s) => s + '=' + h.includes(s)).join(' | '));
