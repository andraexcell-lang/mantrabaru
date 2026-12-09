// Daftar tombol/elset di #toolbar live (panel aktif) + judul (data-hint-title / title).
// Dipakai menyusun isi baris alat replika agar urutan & label kontrol persis live.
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
const hasil = await fr.evaluate(() => {
  const R = (e) => { const r = e.getBoundingClientRect(); return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  const ctl = document.querySelector('section.box-controls');
  const out = { groups: [], controls: [] };
  if (!ctl) return { err: 'no box-controls' };
  const panels = [...ctl.querySelectorAll('.panel')];
  out.panels = panels.map((pn) => {
    const pr = R(pn); const s = getComputedStyle(pn);
    const groups = [...pn.querySelectorAll(':scope > .group, :scope > .separator')].map((g) => {
      const gr = R(g);
      const items = [...g.querySelectorAll(':scope > *, :scope > * > *')]
        .filter((e) => /BUTTON|DIV|SPAN/.test(e.tagName))
        .map((e) => {
          const r = R(e); if (r.w < 6 && r.h < 6) return null;
          const t = e.getAttribute('data-hint-title') || e.getAttribute('aria-label') || e.getAttribute('title') || '';
          return { tag: e.tagName.toLowerCase(), id: e.id || undefined, cls: String(e.className).slice(0, 26), t, ...r };
        }).filter(Boolean);
      return { cls: String(g.className).slice(0, 30), ...gr, items };
    });
    return { cls: String(pn.className).slice(0, 30), ...pr, bg: s.backgroundColor, groups };
  });
  // Semua elemen ber-hint di panel aktif, diurutkan per baris
  const aktif = ctl.querySelector('.panel.active') || panels.find((pn) => pn.offsetWidth > 500) || panels[0];
  out.aktifHints = [...aktif.querySelectorAll('[data-hint-title]')].map((e) => {
    const r = R(e); return { t: e.getAttribute('data-hint-title'), cls: String(e.className).slice(0, 20), x: r.x, y: r.y, w: r.w, h: r.h };
  });
  return out;
});
fs.writeFileSync('.data/oo-toolbar-hints.json', JSON.stringify(hasil, null, 1));
console.log(JSON.stringify({ panels: hasil.panels ? hasil.panels.map((pn) => ({ cls: pn.cls, x: pn.x, w: pn.w, bg: pn.bg, g: pn.groups.length })) : hasil, hints: hasil.aktifHints ? hasil.aktifHints.length : 0 }, null, 1));
if (hasil.aktifHints) {
  const baris = {};
  for (const h of hasil.aktifHints) { const k = Math.round(h.y); (baris[k] = baris[k] || []).push(h.t); }
  console.log('BARIS:');
  for (const [y, arr] of Object.entries(baris).sort((a, b) => a[0] - b[0])) console.log(`y${y} (${arr.length}): ${arr.join(' | ')}`);
}
await p.close();
await browser.disconnect();
