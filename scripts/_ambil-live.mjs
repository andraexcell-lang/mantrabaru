import fs from 'node:fs';
import path from 'node:path';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const jar = cookies.map((c) => c.name + '=' + c.value).join('; ');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const dir = 'docs/live-capture/banding2';
fs.mkdirSync(dir, { recursive: true });
const rute = process.argv.slice(2);
for (const r of rute) {
  const url = 'https://mantrariset.com' + r;
  try {
    const res = await fetch(url, { headers: { cookie: jar, 'user-agent': UA, accept: 'text/html' }, redirect: 'follow' });
    const h = await res.text();
    const nama = r.replace(/^\//, '').replace(/\//g, '__') + '.html';
    fs.writeFileSync(path.join(dir, nama), h);
    console.log(res.status, r, '->', nama, h.length, 'byte', /Keluar/.test(h) ? '[masuk]' : '[?]');
  } catch (e) { console.log('GAGAL', r, e.message); }
}
