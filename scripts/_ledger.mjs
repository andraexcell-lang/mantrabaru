// Dump struktur <li> ledger dalam <main> (judul/proyek/tanggal/nilai) dari file capture / replika.
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const name = process.argv[2];
const dir = 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : bersih(h); };
function dump(main, label) {
  const lis = [...main.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((m) => m[1]);
  console.log(`##### ${label}: ${lis.length} li`);
  lis.forEach((li, i) => {
    const ps = [...li.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => dec(m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()));
    const sp = [...li.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/g)].map((m) => dec(m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim())).filter((x) => x && x !== '');
    console.log(i, JSON.stringify(ps), 'NILAI=', JSON.stringify(sp));
  });
}
dump(mainOf(fs.readFileSync(dir + '/' + name + '.html', 'utf8')), 'LIVE');
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const res = await fetch(BASE + '/' + name.replace(/__/g, '/'), { headers: { cookie }, redirect: 'manual' });
dump(mainOf(await res.text()), 'REPLIKA');
