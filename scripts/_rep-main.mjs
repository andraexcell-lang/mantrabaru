import fs from 'node:fs';
const r = await fetch('http://localhost:3000/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const slug = process.argv[2] || 'itb';
const res = await fetch('http://localhost:3000/dashboard/member/pedoman-kampus/' + slug, { headers: { cookie } });
const h = await res.text();
const m = h.match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
const main = m ? m[1] : h;
const clean = (s) => s.replace(/<[^>]+>/g, '|').replace(/\|+/g, '|');
console.log('REP', slug, 'len', main.length);
console.log(clean(main).replace(/\|/g, ' | ').slice(0, 1600));
// cards
const cards = [...main.matchAll(/flex min-w-\[?260px?\]/g)];
console.log('\ncards-ish:', cards.length);
const titles = [...main.matchAll(/text-\[15px\] leading-snug text-brand-dark hover:text-brand-blue"[^>]*>([^<]*)</g)].map(x=>x[1]);
console.log('bab titles rep:', JSON.stringify(titles));
