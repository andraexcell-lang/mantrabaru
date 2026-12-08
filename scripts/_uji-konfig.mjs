// Uji: konfigPublik tidak pernah membocorkan API key + studio page memuat tombol streaming.
import { konfigPublik, konfigDari, aiSiap, alasanBelumSiap } from '../src/lib/ai-provider.js';

const db = { ai: { aktif: true, penyedia: 'openai', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini', apiKey: 'sk-rahasia-1234567890-abcd' } };
const k = konfigDari(db);
const p = konfigPublik(db);
console.log('aiSiap:', aiSiap(k));
console.log('publik.apiKey:', JSON.stringify(p.apiKey));
console.log('publik.apiKeyTersamar:', p.apiKeyTersamar);
console.log('adaKunci:', p.adaKunci, '| siap:', p.siap, '| penyediaNama:', p.penyediaNama);
console.log('JSON publik memuat kunci asli?', JSON.stringify(p).includes('rahasia'), '(harus false)');

const kosong = konfigPublik({ ai: { aktif: false } });
console.log('alasan belum siap:', alasanBelumSiap(konfigDari({ ai: { aktif: false } })));
console.log('publik saat kosong adaKunci:', kosong.adaKunci, '| siap:', kosong.siap);

// Tombol streaming di studio page (SSR) untuk proyek yang AI-nya aktif.
const B = 'http://localhost:3000';
const r = await fetch(B + '/api/auth/callback/credentials', {
  method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
});
const cookie = (r.headers.getSetCookie() || []).map((x) => x.split(';')[0]).join('; ');
const h = await (await fetch(B + '/dashboard/member/studio/4551556e-554e-467e-aac9-1677ccb39ef1', { headers: { Cookie: cookie } })).text();
console.log('studio HTML → tombol stream:', h.includes('Generate AI (stream)'), '| tombol lama:', h.includes('Generate Ulang Bab'));
