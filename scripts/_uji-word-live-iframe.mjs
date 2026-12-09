// Uji: (1) render halaman live Mode Word dengan cookie, (2) render iframe ONLYOFFICE standalone.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const LIVE = `https://mantrariset.com/dashboard/member/studio/${ID}/word`;
const DOCS = 'https://docs.mantrariset.com/10.0.0-dcf94e073f7515f37582453c6b9d7fc6/web-apps/apps/documenteditor/main/index.html?_dc=10.0.0-169&lang=id&customer=ONLYOFFICE&type=desktop&frameEditorId=mw-editor&isForm=false&compact=true&tabBackground=toolbar-ls&parentOrigin=https://mantrariset.com&uitheme=theme-classic-light&fileType=docx';

const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: { width: 1440, height: 900 } });

// ---------- 1) LIVE ----------
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  for (const c of cookies) {
    try { await page.setCookie({ name: c.name, value: c.value, domain: c.domain || '.mantrariset.com', path: c.path || '/' }); } catch {}
  }
  await page.goto(LIVE, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await new Promise((r) => setTimeout(r, 12000));
  console.log('LIVE title:', await page.title());
  const frames = page.frames().map((f) => f.url().slice(0, 90));
  console.log('FRAMES:', JSON.stringify(frames, null, 1));
  const mainTxt = await page.evaluate(() => {
    const m = document.querySelector('main') || document.body;
    return m.innerText.slice(0, 4000);
  }).catch((e) => 'ERR ' + e.message);
  fs.writeFileSync('docs/live-capture/_live-word-innerText.txt', mainTxt);
  console.log('LIVE innerText len', mainTxt.length);
  await page.screenshot({ path: 'docs/live-capture/live-word-now-1440.png' });
  console.log('shot live ok');
  await page.close();
} catch (e) { console.log('LIVE block ERR', e.message); }

// ---------- 2) IFRAME standalone ----------
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const host = 'data:text/html,' + encodeURIComponent(
    `<!doctype html><html><body style="margin:0;background:#f3f3f3"><iframe src="${DOCS}" width="100%" height="900" frameborder="0" name="frameEditor"></iframe></body></html>`);
  const logs = [];
  page.on('console', (m) => logs.push(m.text().slice(0, 200)));
  page.on('pageerror', (e) => logs.push('PAGEERR ' + e.message.slice(0, 200)));
  await page.goto(host, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await new Promise((r) => setTimeout(r, 15000));
  const frames = page.frames().map((f) => f.url().slice(0, 90));
  console.log('IFRAME FRAMES:', JSON.stringify(frames));
  await page.screenshot({ path: 'docs/live-capture/_docs-iframe-standalone.png' });
  console.log('shot iframe ok');
  console.log('LOGS:', logs.slice(0, 20).join(' | ').slice(0, 1500));
  await page.close();
} catch (e) { console.log('IFRAME block ERR', e.message); }

await browser.disconnect();
