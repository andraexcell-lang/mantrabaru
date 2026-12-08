const BASE = 'http://localhost:3000';
const r = await fetch(`${BASE}/api/auth/callback/credentials`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'andraexcell@gmail.com', password: '321palembang', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const html = await (await fetch(`${BASE}/dashboard/admin/ai`, { headers: { cookie } })).text();
const cek = ['TokenHarbor', 'xAI Grok', 'OpenRouter', 'LM Studio', 'DeepSeek', 'Ambil daftar model', 'Cari &amp; simpan', 'Kreativitas (suhu)', 'Hasil analisis mantrariset.com'];
for (const c of cek) console.log(c.padEnd(28), html.includes(c));
console.log('panjang HTML:', html.length);