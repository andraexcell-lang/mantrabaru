// Tangkapan BERSIH kedua sisi (overlay modal disembunyikan) + dump rect elemen kunci.
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const OUT = 'docs/live-capture';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });

const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }),
  redirect: 'manual',
});
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
console.log('login replika', res.status, kukis.length);
const pr = await browser.newPage();
await pr.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of kukis) { const i = c.indexOf('='); await pr.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await pr.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4000));
await pr.mouse.move(1439, 899);

const dump = await pr.evaluate(() => {
  const kel = [];
  const ambil = (sel, nama) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { nama, x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  // sembunyikan lapisan modal
  document.querySelectorAll('div').forEach((d) => {
    const s = getComputedStyle(d);
    if (s.position === 'fixed' && /rgba\(0,\s*0,\s*0/.test(s.backgroundColor)) {
      const r = d.getBoundingClientRect();
      if (r.width > 800 && r.height > 600) { kel.push({ nama: 'OVERLAY', x: r.x, y: r.y, w: r.width, h: r.height, bg: s.backgroundColor }); d.style.display = 'none'; }
    }
  });
  // cari div ber-border-b (pita) & elemen ber-bg #f1f1f1 / putih di area atas
  document.querySelectorAll('div,section,header,nav,aside,main').forEach((e) => {
    const r = e.getBoundingClientRect();
    const s = getComputedStyle(e);
    if (r.top < 260 && r.height > 12 && r.height < 400 && r.width > 500 && (s.borderBottomWidth !== '0px' || s.backgroundColor !== 'rgba(0, 0, 0, 0)')) {
      kel.push({ nama: 'BOX', tag: e.tagName, x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor, bb: s.borderBottomWidth + ' ' + s.borderBottomColor, klas: String(e.className).slice(0, 70) });
    }
  });
  const ifr = document.querySelector('iframe');
  if (ifr) { const r = ifr.getBoundingClientRect(); kel.push({ nama: 'IFRAME', x: r.x, y: r.y, w: r.width, h: r.height }); }
  return kel;
});
console.log(JSON.stringify(dump, null, 1));
await pr.screenshot({ path: `${OUT}/_bersih-rep-1440.png` });
console.log('shot bersih rep ok');
await pr.close();
await browser.disconnect();
