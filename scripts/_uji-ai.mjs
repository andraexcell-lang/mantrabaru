// Uji end-to-end mesin AI replika: login → POST /api/ai/generate (stream) → periksa DB.
// Jalankan:  node scripts/_uji-ai.mjs
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const SANDI = process.env.SANDI || '321penelitianku';
const PID = process.env.PID || '4551556e-554e-467e-aac9-1677ccb39ef1';

async function login() {
  const res = await fetch(`${BASE}/api/auth/callback/credentials`, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: SANDI, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
  const cookies = (res.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');
  console.log('login status:', res.status, '| cookies:', cookies ? cookies.replace(/=[^;]+/g, '=***') : '(tidak ada)');
  return cookies;
}

async function main() {
  const cookie = await login();
  if (!cookie.includes('session-token')) { console.log('GAGAL dapat sesi.'); process.exit(1); }

  // Ambil struktur proyek lewat halaman studio (memastikan SSR lolos).
  const hal = await fetch(`${BASE}/dashboard/member/studio/${PID}`, { headers: { Cookie: cookie } });
  console.log('studio page:', hal.status);

  const body = { proyekId: PID, bab: 1, subId: '', arahan: 'Fokus pada motivasi kerja.' };
  const res = await fetch(`${BASE}/api/ai/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify(body),
  });
  console.log('generate status:', res.status, res.headers.get('content-type'));
  if (res.status !== 200) { console.log(await res.text()); process.exit(1); }

  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let raw = '';
  let potongan = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    const t = dec.decode(value, { stream: true });
    raw += t;
    potongan++;
    process.stdout.write(t.length > 0 && potongan > 8 && potongan % 4 === 0 ? '.' : '');
  }
  console.log('\n--- RAW (awal 400 char) ---');
  console.log(raw.slice(0, 400).replace(/\n/g, '\\n'));
  const iM = raw.indexOf('[[MANTRA-META]]');
  const iS = raw.indexOf('[[MANTRA-SELESAI]]');
  const iG = raw.indexOf('[[MANTRA-GALAT]]');
  console.log('--- PENANDA ---', { META: iM, SELESAI: iS, GALAT: iG });
  if (iM >= 0) { const nl = raw.indexOf('\n', iM); console.log('META:', raw.slice(iM + 14, nl)); }
  if (iS >= 0) console.log('SELESAI:', raw.slice(iS + 16).trim());
  if (iG >= 0) console.log('GALAT:', raw.slice(iG + 14).trim());
  console.log('langkah stream:', potongan);
}
main().catch((e) => { console.error('ERROR', e); process.exit(1); });
