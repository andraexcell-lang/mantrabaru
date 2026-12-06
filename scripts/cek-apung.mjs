// Uji: komponen apung (AsistenPanel, WhatsAppBubble, InfoUpdateModal) replika
// dibandingkan dengan DOM live docs/live-capture/dashboard__member.html.
// Memakai Edge headless + login lewat halaman replika.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = process.env.BASE || 'http://localhost:3000';
const LIVE = path.resolve('docs/live-capture/dashboard__member.html');

function normalisasi(html) {
  let s = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  s = s.replace(/<!--[\s\S]*?-->/g, '');
  const kelas = [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim());
  const teks = [...s.replace(/<[^>]+>/g, '\u0001').split('\u0001')]
    .map((t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim())
    .filter((t) => t.length > 0);
  return { kelas, teks };
}

function banding(nama, aHtml, bHtml) {
  const a = normalisasi(aHtml);
  const b = normalisasi(bHtml);
  const samaKelas = a.kelas.length === b.kelas.length && a.kelas.every((x, i) => x === b.kelas[i]);
  const samaTeks = a.teks.length === b.teks.length && a.teks.every((x, i) => x === b.teks[i]);
  console.log(`\n=== ${nama} ===`);
  console.log('kelas sama:', samaKelas, `(${a.kelas.length} vs ${b.kelas.length})`);
  console.log('teks  sama:', samaTeks, `(${a.teks.length} vs ${b.teks.length})`);
  if (!samaKelas) {
    for (let i = 0; i < Math.max(a.kelas.length, b.kelas.length); i++) {
      if (a.kelas[i] !== b.kelas[i]) { console.log('  beda kelas #' + i + '\n   replika:', a.kelas[i], '\n   live   :', b.kelas[i]); break; }
    }
  }
  if (!samaTeks) {
    for (let i = 0; i < Math.max(a.teks.length, b.teks.length); i++) {
      if (a.teks[i] !== b.teks[i]) { console.log('  beda teks #' + i + '\n   replika:', JSON.stringify(a.teks[i]), '\n   live   :', JSON.stringify(b.teks[i])); break; }
    }
  }
  return samaKelas && samaTeks;
}

const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled'],
  defaultViewport: { width: 1440, height: 1200, deviceScaleFactor: 1 },
});
const page = await browser.newPage();

await page.goto(BASE + '/', { waitUntil: 'domcontentloaded', timeout: 60000 });
const loginJson = await page.evaluate(async (base) => {
  const r = await fetch(base + '/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/dashboard/member' }),
  });
  return { status: r.status, text: (await r.text()).slice(0, 120) };
}, BASE);
console.log('login via fetch:', JSON.stringify(loginJson));
await page.goto(BASE + '/dashboard/member', { waitUntil: 'networkidle2', timeout: 60000 });
console.log('path=', await page.evaluate(() => location.pathname));
await new Promise((r) => setTimeout(r, 1800));

const ambil = (sel, all) =>
  page.evaluate((s, a) => {
    if (a) return [...document.querySelectorAll(s)].map((e) => e.outerHTML).join('');
    const e = document.querySelector(s);
    return e ? e.outerHTML : '';
  }, sel, all);

const replikaTombolApung = await ambil('button.mr-apung', false);
const replikaWa = await ambil('div.mr-apung', false);
const replikaModal = await ambil('div.fixed.inset-0.z-\\[60\\]', false);
console.log('replika: tombolApung', replikaTombolApung.length, '| wa', replikaWa.length, '| modal', replikaModal.length);

await browser.close();

const htmlLive = fs.readFileSync(LIVE, 'utf8');
const liveTombolApung = (htmlLive.match(/<button[^>]*class="mr-apung[\s\S]*?<\/button>/) || [''])[0];
const liveWa = (htmlLive.match(/<div class="mr-apung fixed bottom-5 right-5 z-40">[\s\S]*?<\/div>/) || [''])[0];
const liveModal = (htmlLive.match(/<div class="fixed inset-0 z-\[60\][\s\S]*?Mengerti<\/button>\s*<\/div>\s*<\/div>\s*<\/div>/) || [''])[0];
console.log('live   : tombolApung', liveTombolApung.length, '| wa', liveWa.length, '| modal', liveModal.length);

let lulus = 0;
if (banding('Tombol apung AsistenPanel', replikaTombolApung, liveTombolApung)) lulus++;
if (banding('WhatsAppBubble', replikaWa, liveWa)) lulus++;
if (banding('InfoUpdateModal', replikaModal, liveModal)) lulus++;
console.log(`\nHASIL: ${lulus}/3 area sama persis`);
