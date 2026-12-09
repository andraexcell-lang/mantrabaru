// Uji PERSISTENSI: tebalkan potongan teks -> blur (simpan) -> reload -> cek tanda bold bertahan.
import puppeteer from 'puppeteer-core';
const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const r0 = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookieStr = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
const p = await browser.newPage();
await p.setViewport({ width: 1440, height: 900 });
for (const pair of cookieStr.split('; ')) {
  const i = pair.indexOf('='); if (i < 0) continue;
  await p.setCookie({ name: pair.slice(0, i), value: pair.slice(i + 1), url: BASE + '/', secure: pair.startsWith('__Secure-'), httpOnly: true, sameSite: 'Lax' }).catch(() => {});
}
await p.goto(`${BASE}/dashboard/member/studio/${ID}/word`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForSelector('.naskah-a4[contenteditable="true"]', { timeout: 60000 }).catch(() => {});
await sleep(2500);

const info = await p.evaluate(() => {
  const els = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')];
  const el = els.find((e) => e.textContent.trim().length > 40);
  el.focus();
  const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node, target = null;
  while ((node = tw.nextNode())) { if (node.textContent.trim().length > 8) { target = node; break; } }
  const frag = target.textContent.slice(0, 20);
  const rng = document.createRange(); rng.setStart(target, 0); rng.setEnd(target, Math.min(20, target.textContent.length));
  const s = window.getSelection(); s.removeAllRanges(); s.addRange(rng);
  const before = el.innerHTML;
  const btn = document.querySelector('button[title="Tebal"]');
  btn.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
  btn.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  const after = el.innerHTML;
  return { frag, changed: before !== after, after };
});
console.log('fragmen terpilih :', JSON.stringify(info.frag));
console.log('berubah          :', info.changed);
console.log('markup sesudah   :', info.after.replace(/\s+/g, ' ').slice(0, 240));

await p.evaluate(() => { const el = [...document.querySelectorAll('.naskah-a4[contenteditable="true"]')].find((e) => e.textContent.trim().length > 40); el.blur(); });
console.log('menunggu simpan (server action)...');
await sleep(4000);

await p.reload({ waitUntil: 'domcontentloaded', timeout: 60000 });
await p.waitForSelector('.naskah-a4[contenteditable="true"]', { timeout: 60000 }).catch(() => {});
await sleep(2500);

const cek = await p.evaluate((frag) => {
  for (const el of document.querySelectorAll('.naskah-a4[contenteditable="true"]')) {
    if (!el.textContent.includes(frag)) continue;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (!n.textContent.includes(frag)) continue;
      const par = n.parentElement;
      const gaya = getComputedStyle(par).fontWeight;
      return { found: true, tag: par.tagName, berat: gaya, bold: parseInt(gaya, 10) >= 600 || /<(b|strong)/i.test(par.outerHTML), snip: par.outerHTML.replace(/\s+/g, ' ').slice(0, 200) };
    }
  }
  return { found: false };
}, info.frag);

console.log('\n=== SETELAH RELOAD ===');
console.log('fragmen ditemukan:', cek.found, '| tag:', cek.tag, '| font-weight:', cek.berat, '| BOLD:', cek.bold);
console.log('cuplikan         :', cek.snip);
console.log(cek.bold ? '\nHASIL: PERSISTEN — perubahan pita tersimpan & bertahan setelah reload.' : '\nHASIL: TIDAK PERSISTEN — perubahan hilang setelah reload.');

await p.close(); await browser.disconnect();