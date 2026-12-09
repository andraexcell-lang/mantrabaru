import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';

const r0 = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
});
const cookie = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const res = await fetch(`${BASE}/dashboard/member/studio/${ID}/word`, { headers: { cookie }, redirect: 'manual' });
const html = await res.text();
fs.writeFileSync('docs/live-capture/_ssr-word-09.html', html);
console.log('replika word', res.status, html.length, 'b');

const live = fs.readFileSync(`docs/live-capture/live-word-${ID}.html`, 'utf8');
console.log('live   word', live.length, 'b');

function mainOf(h) {
  const a = h.indexOf('<main');
  const b = h.indexOf('</main>');
  return a >= 0 && b > a ? h.slice(a, b) : h;
}
const kelas = (h) => [...mainOf(h).matchAll(/class="([^"]*)"/g)].map((m) => m[1]);
const teks = (h) => [...mainOf(h).matchAll(/>([^<>]+)</g)].map((m) => m[1].replace(/\s+/g, ' ').trim()).filter(Boolean);

const kl = kelas(live), kr = kelas(html);
const tl = teks(live), tr = teks(html);
console.log('\nclass: live', kl.length, '| replika', kr.length);
console.log('text : live', tl.length, '| replika', tr.length);

const maxK = Math.max(kl.length, kr.length);
let bedaK = 0;
for (let i = 0; i < maxK; i++) {
  if (kl[i] !== kr[i]) {
    bedaK++;
    if (bedaK <= 25) {
      console.log(`\n[class #${i}]`);
      console.log(' LIVE:', JSON.stringify(kl[i] || ''));
      console.log(' REP :', JSON.stringify(kr[i] || ''));
    }
  }
}
console.log('\nTOTAL class beda:', bedaK);

const maxT = Math.max(tl.length, tr.length);
let bedaT = 0;
for (let i = 0; i < maxT; i++) {
  if (tl[i] !== tr[i]) {
    bedaT++;
    if (bedaT <= 30) {
      console.log(`\n[teks #${i}]`);
      console.log(' LIVE:', JSON.stringify((tl[i] || '').slice(0, 160)));
      console.log(' REP :', JSON.stringify((tr[i] || '').slice(0, 160)));
    }
  }
}
console.log('\nTOTAL teks beda:', bedaT);