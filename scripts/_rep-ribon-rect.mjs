// Rect elemen bilah pita REPLIKA (untuk membandingkan dengan live).
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const BASE = 'http://localhost:3000';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }), redirect: 'manual',
});
const kukis = (res.headers.getSetCookie ? res.headers.getSetCookie() : []).map((c) => c.split(';')[0]);
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of kukis) { const i = c.indexOf('='); await p.setCookie({ name: c.slice(0, i), value: c.slice(i + 1), url: `${BASE}/`, secure: true, httpOnly: true, sameSite: 'Lax' }); }
await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 3500));
const h = await p.evaluate(() => {
  const R = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bg: s.backgroundColor, bb: s.borderBottomWidth } };
  const pita = Array.from(document.querySelectorAll('div')).find((d) => {
    const a = d.children[0];
    return a && a.firstElementChild && /ONLYOFFICE/.test(a.firstElementChild.textContent) && d.children.length === 2;
  });
  const out = { pita: R(pita) };
  if (pita) {
    const anak = Array.from(pita.children);
    out.barisTab = R(anak[0]);
    out.barisAlat = R(anak[1]);
    if (anak[0]) {
      const sp = anak[0].querySelector('span');
      out.logo = { teks: sp ? sp.textContent : null, rect: R(sp) };
      const tab = Array.from(anak[0].querySelectorAll('button'));
      out.tab = tab.map((b) => ({ t: b.textContent.trim(), w: +b.getBoundingClientRect().width.toFixed(1), x: +b.getBoundingClientRect().x.toFixed(1) }));
    }
  }
  return out;
});
console.log(JSON.stringify(h, null, 1));
await p.close();
await browser.disconnect();
