// Banding FRESH LIVE (docs/live-capture/fresh) vs REPLIKA untuk SEMUA halaman.
// Menulis laporan ke docs/live-capture/fresh/LAPORAN.md dan ringkasan ke konsol.
import fs from 'node:fs';
import path from 'node:path';
const BASE = 'http://localhost:3000';
const DIR = 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const bodyOf = (h) => { const m = bersih(h).match(/<body\b[^>]*>([\s\S]*?)<\/body>/); return m ? m[1] : ''; };
const potong = (h) => { const m = mainOf(h); return m || bodyOf(h); };

const r0 = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login replika', r0.status, 'cookie', !!cookie);

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\.html$/, '')).sort();
const hasil = [];
for (const n of files) {
  const route = n === 'beranda' ? '/' : (n === 'login' || n === 'register') ? '/dashboard/member' : n === 'unduh__MantraRisetWordSetup.exe' ? '/dashboard/member/studio/c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c' : n === 'dashboard__member' ? '/dashboard/member' : '/' + n.replace(/__/g, '/');
  let html = '';
  try { const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' }); html = res.status === 200 ? await res.text() : ''; } catch (e) { hasil.push({ n, st: 'ERR', ket: e.message }); continue; }
  const lq = norm(potong(fs.readFileSync(path.join(DIR, n + '.html'), 'utf8')));
  const rq = norm(potong(html));
  if (!lq.kelas.length && !lq.teks.length) { hasil.push({ n, st: 'CSR', ket: 'live main kosong (client-rendered)' }); continue; }
  const bedaK = lq.kelas.length !== rq.kelas.length || lq.kelas.some((x, i) => x !== rq.kelas[i]);
  const bedaT = lq.teks.length !== rq.teks.length || lq.teks.some((x, i) => x !== rq.teks[i]);
  if (!bedaK && !bedaT) { hasil.push({ n, st: 'OK', ket: `${lq.kelas.length}k/${lq.teks.length}t` }); continue; }
  let dk = -1, dt = -1;
  for (let i = 0; i < Math.max(lq.kelas.length, rq.kelas.length); i++) if (lq.kelas[i] !== rq.kelas[i]) { dk = i; break; }
  for (let i = 0; i < Math.max(lq.teks.length, rq.teks.length); i++) if (lq.teks[i] !== rq.teks[i]) { dt = i; break; }
  hasil.push({ n, st: 'BEDA', dk, dt,
    kl: dk >= 0 ? `live="${(lq.kelas[dk]||'').slice(0,110)}" rep="${(rq.kelas[dk]||'').slice(0,110)}"` : '',
    tl: dt >= 0 ? `live="${(lq.teks[dt]||'').slice(0,90)}" rep="${(rq.teks[dt]||'').slice(0,90)}"` : '',
    jk: lq.kelas.length, jt: lq.teks.length, rk: rq.kelas.length, rt: rq.teks.length });
}
const ok = hasil.filter((h) => h.st === 'OK'); const beda = hasil.filter((h) => h.st === 'BEDA'); const csr = hasil.filter((h) => h.st === 'CSR'); const err = hasil.filter((h) => h.st === 'ERR');
const lines = ['# Laporan banding LIVE (fresh) vs REPLIKA', `Dibuat: ${new Date().toISOString()}`, '', `Ringkasan: ${ok.length} identik, ${beda.length} beda, ${csr.length} CSR (live main kosong), ${err.length} error dari ${hasil.length} halaman.`, '', '## BEDA'];
for (const h of beda) lines.push(`- ${h.n}  (live ${h.jk}k/${h.jt}t vs rep ${h.rk}k/${h.rt}t)\n    kelas#${h.dk} ${h.kl}\n    teks#${h.dt} ${h.tl}`);
lines.push('', '## CSR (live tanpa main/body bermakna — tidak bisa dibanding raw)');
for (const h of csr) lines.push('- ' + h.n);
lines.push('', '## ERROR');
for (const h of err) lines.push('- ' + h.n + ' :: ' + h.ket);
fs.writeFileSync(path.join(DIR, 'LAPORAN.md'), lines.join('\n') + '\n');
console.log(`\nidentik ${ok.length} | beda ${beda.length} | CSR ${csr.length} | err ${err.length}`);
console.log('\n== BEDA ==');
for (const h of beda) console.log(`${h.n}  live ${h.jk}k/${h.jt}t vs rep ${h.rk}k/${h.rt}t`);
console.log('\n== CSR ==');
console.log(csr.map((h) => h.n).join(', '));
if (err.length) { console.log('\n== ERR =='); for (const h of err) console.log(h.n, h.ket); }
