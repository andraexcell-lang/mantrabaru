// Diff LCS untuk 14 halaman BEDA yang tersisa.
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
function lcsDiff(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push(['-', a[i]]); i++; }
    else { out.push(['+', b[j]]); j++; }
  }
  while (i < n) out.push(['-', a[i++]]);
  while (j < m) out.push(['+', b[j++]]);
  return out;
}
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const names = process.argv.slice(2);
for (const name of names) {
  const res = await fetch(BASE + '/' + name.replace(/__/g, '/'), { headers: { cookie } });
  const rep = norm(mainOf(await res.text()));
  const live = norm(mainOf(fs.readFileSync('docs/live-capture/fresh/' + name + '.html', 'utf8')));
  console.log(`\n==================== ${name}  (live ${live.kelas.length}k/${live.teks.length}t | rep ${rep.kelas.length}k/${rep.teks.length}t)`);
  for (const [label, key] of [['TEKS', 'teks'], ['KELAS', 'kelas']]) {
    const d = lcsDiff(live[key], rep[key]);
    const changes = d.filter((x) => x[0] !== ' ');
    console.log(`-- ${label} beda-lcs=${changes.length}`);
    for (const [s, v] of changes) console.log(`   ${s} ${JSON.stringify((v || '').slice(0, 160))}`);
  }
}
