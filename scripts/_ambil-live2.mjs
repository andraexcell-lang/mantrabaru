// Ambil ulang (fresh) halaman LIVE ke docs/live-capture/fresh/ untuk banding hari ini.
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'docs/live-capture/fresh';
fs.mkdirSync(OUT, { recursive: true });
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const jar = cookies.map((c) => `${c.name}=${c.value}`).join('; ');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const rute = ['/dashboard/member', '/dashboard/member/affiliate', '/dashboard/member/billing', '/dashboard/member/proyek-baru', '/dashboard/member/custom', '/dashboard/member/artikel-sinta/baru', '/dashboard/member/penulisan', '/dashboard/member/karil'];
for (const r of rute) {
  try {
    const res = await fetch('https://mantrariset.com' + r, { headers: { cookie: jar, 'user-agent': UA }, redirect: 'manual' });
    const html = await res.text();
    const nama = (r === '/dashboard/member' ? 'dashboard__member' : r.replace(/^\//, '').replace(/\//g, '__')) + '.html';
    fs.writeFileSync(path.join(OUT, nama), html);
    console.log(res.status, r, '->', nama, html.length, 'byte');
  } catch (e) {
    console.log('ERR', r, e.message);
  }
}
