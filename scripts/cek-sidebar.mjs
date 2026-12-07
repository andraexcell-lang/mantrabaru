// Banding struktur sidebar (heading grup + label tautan) LIVE vs REPLIKA.
// Pakai cookie live tersimpan + login replika.
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const DIR = path.resolve('docs/banding-klik');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = 'https://mantrariset.com';
const REP = 'http://localhost:3000';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));

function petakan(h) {
  const m = h.match(/<aside[^>]*mr-laci[\s\S]*?<\/aside>/);
  if (!m) return { err: 'aside tidak ditemukan' };
  const s = m[0].replace(/<style[\s\S]*?<\/style>/g, '').replace(/<svg[\s\S]*?<\/svg>/g, '');
  const nav = (s.match(/<nav[\s\S]*?<\/nav>/) || [''])[0];
  const out = [];
  for (const t of nav.matchAll(/<([a-z0-9]+)([^>]*)>([^<>]*)</gi)) {
    const tag = t[1].toLowerCase(), at = t[2] || '', txt = t[3].trim();
    if (!txt) continue;
    if (tag === 'a' || tag === 'button') {
      const href = (at.match(/href=\"([^\"]*)\"/) || [])[1] || '';
      out.push(`${tag}:${txt}${href ? ' -> ' + href.replace('https://mantrariset.com', '') : ''}`);
    } else if (tag === 'p') {
      out.push(`## ${txt}`);
    }
  }
  return { nav: out };
}

const b = await puppeteer.launch({ executablePath: EDGE, headless: 'new', protocolTimeout: 600000, args: ['--no-sandbox'] });
try {
  // LIVE
  const p1 = await b.newPage();
  await p1.setCookie(...cookies.map(({ name, value, domain, path: pth, expires, httpOnly, secure, sameSite }) => ({ name, value, domain, path: pth, expires, httpOnly, secure, sameSite })));
  await p1.goto(LIVE + '/dashboard/member', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));
  const liveHtml = await p1.content();
  const L = petakan(liveHtml);

  // REPLIKA (login dulu)
  const p2 = await b.newPage();
  await p2.goto(REP + '/login', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p2.evaluate(async () => {
    await fetch('/api/auth/callback/credentials', {
      method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }).toString(),
    });
  });
  await p2.goto(REP + '/dashboard/member', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2000));
  const repHtml = await p2.content();
  const R = petakan(repHtml);

  const out = ['# Struktur sidebar: LIVE vs REPLIKA\n', '## LIVE\n', ...L.nav.map((x) => '- ' + x), '\n## REPLIKA\n', ...R.nav.map((x) => '- ' + x)];
  fs.writeFileSync(path.join(DIR, 'sidebar.md'), out.join('\n'));
  console.log('LIVE:\n' + L.nav.join('\n'));
  console.log('\nREPLIKA:\n' + R.nav.join('\n'));
} finally { await b.close(); }
