// Render halaman LIVE di Edge (headless) lalu ekstrak <main> (post-hydration) ke docs/live-capture/render/.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT = 'docs/live-capture/render';
fs.mkdirSync(OUT, { recursive: true });
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));

const rute = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: EDGE, headless: 'new', protocolTimeout: 600000, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });
  await page.setCookie(...cookies.map((c) => ({ name: c.name, value: c.value, domain: c.domain.replace(/^\./, ''), path: c.path || '/', ...(c.expires && c.expires > 0 ? { expires: c.expires } : {}), httpOnly: !!c.httpOnly, secure: !!c.secure })));
  for (const r of rute) {
    try {
      await page.goto('https://mantrariset.com' + r, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await new Promise((res) => setTimeout(res, 3500));
      const html = await page.evaluate(() => document.querySelector('main')?.outerHTML || document.body.outerHTML);
      const nama = (r === '/dashboard/member' ? 'dashboard__member' : r.replace(/^\//, '').replace(/\//g, '__')) + '.html';
      fs.writeFileSync(path.join(OUT, nama), html);
      console.log('OK', r, html.length, '->', nama);
    } catch (e) { console.log('ERR', r, e.message); }
  }
} finally { await browser.close(); }
