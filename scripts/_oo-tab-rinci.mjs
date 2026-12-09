// Rincian gaya tab aktif + isi kanan bilah tab live.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const LIVE = 'https://mantrariset.com';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const live = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
for (const c of live) {
  const d = { name: c.name, value: c.value, secure: true, sameSite: c.sameSite || 'Lax', url: `${LIVE}/` };
  if (!(String(c.name).startsWith('__Host-') || String(c.name).startsWith('__Secure-')) && c.domain) d.domain = c.domain;
  if (c.httpOnly) d.httpOnly = true;
  try { await p.setCookie(d); } catch {}
}
await p.goto(`${LIVE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await new Promise((r) => setTimeout(r, 15000));
const fr = p.frames().find((f) => f.url().includes('documenteditor'));
const h = await fr.evaluate(() => {
  const s = (e) => { const c = getComputedStyle(e); return { bg: c.backgroundColor, warna: c.color, font: c.font, pad: c.padding, border: c.borderTopWidth + '/' + c.borderBottomWidth + ' ' + c.borderBottomColor, tinggi: c.height, bb: c.boxShadow }; };
  const act = document.querySelector('li.ribtab.active');
  const out = { aktif: { teks: act.innerText.trim(), gaya: s(act) } };
  const a = getComputedStyle(act, '::after'); const b = getComputedStyle(act, '::before');
  out.aktifAfter = { konten: a.content, bg: a.backgroundColor, h: a.height, w: a.width, bottom: a.bottom, pos: a.position };
  out.aktifBefore = { konten: b.content, bg: b.backgroundColor, h: b.height, w: b.width, bottom: b.bottom };
  const non = document.querySelectorAll('li.ribtab')[1];
  out.nonAktif = { teks: non.innerText.trim(), gaya: s(non) };
  // kanan
  const dn = document.querySelector('#box-doc-name');
  out.namaDok = { teks: dn ? dn.innerText.trim().slice(0, 80) : null, gaya: dn ? s(dn) : null };
  const rb = document.querySelector('#box-right-btn-group');
  out.kanan = rb ? { teks: rb.innerText.trim().slice(0, 80), jumlahAnak: rb.querySelectorAll('*').length } : null;
  // label tab semua
  out.labelTab = Array.from(document.querySelectorAll('li.ribtab')).map((e) => ({ t: e.innerText.trim(), w: +e.getBoundingClientRect().width.toFixed(1) }));
  // periksa font tab
  return out;
});
console.log(JSON.stringify(h, null, 1));
await p.close();
await browser.disconnect();
