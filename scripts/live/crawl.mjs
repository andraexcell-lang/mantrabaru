import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const ORIGIN = 'https://mantrariset.com';
const OUT = path.resolve('docs/live-capture');
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';
const MAX_PAGES = Number(process.env.MAX_PAGES || 130);

fs.mkdirSync(OUT, { recursive: true });
const manifest = [];
const seen = new Set();
const queue = [];

const slugify = (p) => {
  let s = p.replace(ORIGIN, '').replace(/^\/+|\/+$/g, '');
  if (!s) s = 'beranda';
  return s.replace(/[?#].*$/, '').replace(/[\/\\]+/g, '__').replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 120) || 'beranda';
};
const norm = (u) => {
  try { const x = new URL(u, ORIGIN); if (x.origin !== ORIGIN) return null; return x.pathname.replace(/\/+$/, '') || '/'; }
  catch { return null; }
};
const skip = (p) => /^\/(api|_next|favicon|manifest|sw\.js|robots|sitemap)/.test(p) || /\.(png|jpg|jpeg|svg|webp|ico|css|js|json|xml|txt|pdf|docx|pptx|zip)$/i.test(p);

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: false, // Turnstile lolos di mode headful
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,2400'],
  defaultViewport: { width: 1440, height: 2400, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0');
page.setDefaultTimeout(45000);

// ---------- LOGIN ----------
async function login() {
  console.log('>> Login...');
  await page.goto(ORIGIN + '/login', { waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {});
  await page.waitForSelector('#email', { timeout: 20000 });
  await page.type('#email', EMAIL, { delay: 10 });
  await page.type('#password', PASS, { delay: 10 });
  // tunggu token Turnstile terisi (maks 30 dtk)
  for (let i = 0; i < 30; i++) {
    const t = await page.evaluate(() => { const el = document.querySelector('input[name="cf-turnstile-response"]'); return el ? el.value : ''; });
    if (t) { console.log('>> Turnstile token OK (', t.length, ')'); break; }
    await new Promise(r => setTimeout(r, 1000));
  }
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 45000 }).catch(() => {}),
    page.click('button[type=submit]'),
  ]);
  await new Promise(r => setTimeout(r, 2500));
  const url = page.url();
  console.log('>> Setelah login, URL:', url);
  const body = await page.evaluate(() => document.body.innerText.slice(0, 300));
  console.log('>> Cuplikan:', body.replace(/\s+/g, ' ').slice(0, 200));
  return !/\/login/i.test(url);
}

const loggedIn = await login();

// ---------- CRAWL ----------
function enqueue(u) {
  const p = norm(u);
  if (!p || skip(p) || seen.has(p)) return;
  seen.add(p);
  queue.push(p);
}

// seed publik
for (const p of ['/', '/fitur', '/asisten', '/harga', '/tentang', '/faq', '/login', '/register', '/kontak', '/plugin-word', '/blog', '/syarat', '/privasi', '/refund']) enqueue(p);
if (loggedIn) enqueue('/dashboard/member');

async function capture(p) {
  const url = ORIGIN + p;
  const slug = slugify(p);
  const rec = { path: p, url, slug, title: '', finalUrl: '', status: null, links: [], buttons: [], ok: false, note: '' };
  try {
    const resp = await page.goto(url, { waitUntil: 'networkidle2', timeout: 45000 }).catch(async () => {
      return await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }).catch(() => null);
    });
    rec.status = resp ? resp.status() : null;
    await new Promise(r => setTimeout(r, 900));
    rec.finalUrl = page.url();
    rec.title = await page.title().catch(() => '');
    // screenshot full page
    await page.screenshot({ path: path.join(OUT, slug + '.png'), fullPage: true }).catch(e => { rec.note += ' screenshot:' + e.message; });
    // html + text
    const html = await page.content().catch(() => '');
    fs.writeFileSync(path.join(OUT, slug + '.html'), html);
    const txt = await page.evaluate(() => document.body ? document.body.innerText : '').catch(() => '');
    fs.writeFileSync(path.join(OUT, slug + '.txt'), txt);
    // links & buttons
    const data = await page.evaluate(() => {
      const links = [...document.querySelectorAll('a[href]')].map(a => ({ t: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70), h: a.getAttribute('href') }));
      const buttons = [...document.querySelectorAll('button, [role=button]')].map(b => ({ t: (b.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70), type: b.type || '' }));
      return { links, buttons };
    }).catch(() => ({ links: [], buttons: [] }));
    rec.links = data.links;
    rec.buttons = data.buttons;
    rec.ok = true;
    // enqueue internal links (hanya yang berada di area publik/dashboard)
    for (const l of data.links) if (l.h) enqueue(l.h);
  } catch (e) {
    rec.note += ' ERR:' + e.message;
  }
  manifest.push(rec);
  console.log(`[${manifest.length}] ${rec.ok ? 'OK ' : 'ERR'} ${p} -> ${rec.finalUrl} (${rec.links.length} link, ${rec.buttons.length} btn)`);
}

let guard = 0;
while (queue.length && manifest.length < MAX_PAGES && guard < MAX_PAGES * 3) {
  guard++;
  const p = queue.shift();
  // kalau tidak login, jangan masuki dashboard
  if (!loggedIn && p.startsWith('/dashboard')) continue;
  await capture(p);
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), loggedIn, count: manifest.length, pages: manifest }, null, 2));
}

await browser.close();
console.log(`\nSELESAI: ${manifest.length} halaman. Manifest: docs/live-capture/manifest.json`);