import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT = path.resolve('docs/live-capture');
fs.mkdirSync(OUT, { recursive: true });

function log(...a) { console.log(...a); }

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,2200'],
  defaultViewport: { width: 1440, height: 2200, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
page.setDefaultTimeout(45000);

// --- Beranda ---
log('Buka beranda...');
await page.goto('https://mantrariset.com/', { waitUntil: 'networkidle2', timeout: 60000 }).catch(e => log('warn goto:', e.message));
const homeTitle = await page.title();
const homeLinks = await page.$$eval('a[href]', (as) => as.map(a => ({ text: (a.textContent || '').trim().slice(0, 60), href: a.getAttribute('href') })));
const homeButtons = await page.$$eval('button', (bs) => bs.map(b => (b.textContent || '').trim().slice(0, 60)));
log('TITLE:', homeTitle);
log('Jumlah link beranda:', homeLinks.length, '| button:', homeButtons.length);
const uniqNav = [...new Map(homeLinks.filter(l => l.href && !l.href.startsWith('#')).map(l => [l.href, l])).values()];
log('\n--- LINK NAVIGASI ---');
for (const l of uniqNav.slice(0, 80)) log('  ', JSON.stringify(l.text), '->', l.href);
log('\n--- TOMBOL ---');
log(homeButtons.filter(Boolean).slice(0, 60).join(' | '));

fs.writeFileSync(path.join(OUT, 'recon-home.json'), JSON.stringify({ title: homeTitle, links: uniqNav, buttons: homeButtons }, null, 2));

// --- Login ---
log('\nBuka /login...');
await page.goto('https://mantrariset.com/login', { waitUntil: 'networkidle2', timeout: 60000 }).catch(e => log('warn goto login:', e.message));
log('URL sekarang:', page.url(), '| title:', await page.title());
const inputs = await page.$$eval('input', (is) => is.map(i => ({ type: i.type, name: i.name, id: i.id, placeholder: i.placeholder, autocomplete: i.autocomplete })));
log('INPUT LOGIN:', JSON.stringify(inputs, null, 2));
const lbuttons = await page.$$eval('button, a[role=button]', (bs) => bs.map(b => ({ text: (b.textContent || '').trim().slice(0, 50), type: b.type || '' })));
log('TOMBOL LOGIN:', JSON.stringify(lbuttons, null, 2));
fs.writeFileSync(path.join(OUT, 'recon-login.json'), JSON.stringify({ url: page.url(), inputs, buttons: lbuttons }, null, 2));

await browser.close();
log('\nSELESAI RECON');