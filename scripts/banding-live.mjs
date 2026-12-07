// BANDINGKAN LANGSUNG: mantrariset.com (live-now) vs replika (localhost:3000)
// Analisis LANGSUNG ke situs live (bukan mengandalkan rekaman docs/live-capture/aktivitas/*).
//
// Pakai: node scripts/banding-live.mjs [rute...]
// Keluaran:
//   docs/live-capture/live-now/<slug>.html      (bukti HTML live)
//   docs/live-capture/live-now/_analisis.json   (ekstraksi terstruktur: judul, tombol, tautan, iframe, teks)
//   docs/live-capture/live-now/analisis-live.md (ringkasan analisis live)
//   docs/live-capture/live-now/laporan-banding.md (tabel % cocok + detail teks)
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = 'https://mantrariset.com';
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';
const COOKIE_LIVE = path.resolve('.data/live-cookies.json');
const DIR = path.resolve('docs/live-capture/live-now');
fs.mkdirSync(DIR, { recursive: true });

const PROYEK = '09dbb143-751e-4d62-a514-618c1f349816';
const RUTE = process.argv.slice(2).filter((a) => a.startsWith('/'));
const DAFTAR = RUTE.length
  ? RUTE
  : [
      '/dashboard/member',
      '/dashboard/member/proyek',
      '/dashboard/member/olah-data',
      '/dashboard/member/brainstorming',
      `/dashboard/member/studio/${PROYEK}`,
      `/dashboard/member/studio/${PROYEK}/word`,
    ];

const tidur = (ms) => new Promise((r) => setTimeout(r, ms));
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const teksOf = (s) => dec(s.replace(/<[^>]+>/g, '\u0001')).split('\u0001').map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
const norm = (s) => ({ kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')), teks: teksOf(s) });

// ---- tangkap satu atribut dari tag ----
const attrAll = (html, tag, at) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'gi'))]
  .map((m) => { const a = m[0].match(new RegExp(`${at}="([^"]*)"`)); return a ? dec(a[1]).replace(/\s+/g, ' ').trim() : null; })
  .filter((x) => x !== null && x !== '');

// ---- analisis terstruktur halaman live ----
function analisis(html, route) {
  const m = mainOf(html);
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [, ''])[1].replace(/\s+/g, ' ').trim();
  const headings = [...m.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((x) => ({ level: +x[1], teks: teksOf(x[2]).join(' ') })).filter((x) => x.teks);
  const tombol = attrAll(m, 'button', 'aria-label').concat(attrAll(m, 'button', 'title'));
  const tautan = [...m.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map((x) => ({ href: dec(x[1]), teks: teksOf(x[2]).join(' ').slice(0, 60) }))
    .filter((x) => x.teks || x.href.startsWith('/'));
  const forms = [...html.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)].map((x) => ({
    action: (x[0].match(/action="([^"]*)"/) || [, ''])[1],
    inputs: [...x[0].matchAll(/<(input|select|textarea)\b[^>]*>/gi)].map((i) => ({
      tag: i[1].toLowerCase(),
      name: (i[0].match(/name="([^"]*)"/) || [, ''])[1],
      type: (i[0].match(/type="([^"]*)"/) || [, ''])[1],
    })),
  }));
  const iframes = attrAll(html, 'iframe', 'src');
  return {
    route, title, mainBytes: m.length, mainTeks: teksOf(m).length,
    headings: headings.slice(0, 40), tombol: [...new Set(tombol)].slice(0, 60),
    tautan: tautan.slice(0, 50), forms, iframes,
    teksContoh: teksOf(m).slice(0, 60),
  };
}

// LCS sederhana
function lcsCocok(a, b) {
  const n = a.length, m = b.length;
  if (!n || !m) return { a: new Set(), b: new Set(), panjang: 0 };
  if (n > 3000 || m > 3000) return null;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ia = new Set(), ib = new Set();
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { ia.add(i); ib.add(j); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { a: ia, b: ib, panjang: dp[0][0] };
}

// ---- ambil halaman live dengan sabar + ulang ----
async function ambilLive(page, url, opsi = {}) {
  let terakhir = '';
  for (let coba = 1; coba <= 2; coba++) {
    try {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.waitForSelector('main', { timeout: 60000 });
      if (opsi.pilih) { try { await page.waitForSelector(opsi.pilih, { timeout: opsi.tunggu || 45000 }); } catch {} }
      await tidur(opsi.jeda || 5000);
      terakhir = await page.content();
      const panjang = mainOf(terakhir).length;
      if (panjang > (opsi.minMain || 800)) return terakhir;
      console.log(`  (coba ${coba}) main hanya ${panjang} byte, ulangi…`);
    } catch (e) { console.log(`  (coba ${coba}) gagal: ${String(e).slice(0, 120)}`); }
    await tidur(3000);
  }
  return terakhir;
}

// ---- login replika ----
const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login replika:', r.status, '| cookie:', !!cookie);

// ---- browser live ----
const cookies = JSON.parse(fs.readFileSync(COOKIE_LIVE, 'utf8'));
const browser = await puppeteer.launch({
  executablePath: EDGE,
  headless: true,
  args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,960', '--lang=id-ID'],
  defaultViewport: { width: 1440, height: 960 },
});
const page = await browser.newPage();
await page.setCookie(...cookies);

const analisisArr = [];
const baris = ['# Banding LANGSUNG: live-now vs replika', '', `Dibuat: ${new Date().toISOString()}`, ''];
const ringkas = [];

for (const route of DAFTAR) {
  const slug = route.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase();
  process.stdout.write(`\n### ${route}\n`);
  const opsi = /\/word$/.test(route) ? { jeda: 9000, pilih: 'iframe[src*="documenteditor"]', tunggu: 40000, minMain: 3000 } : (/\/studio\//.test(route) ? { jeda: 7000, minMain: 5000 } : {});

  const htmlLive = await ambilLive(page, LIVE + route, opsi);
  if (htmlLive) fs.writeFileSync(path.join(DIR, `${slug}.html`), htmlLive);

  let htmlRep = '';
  try {
    const res = await fetch(BASE + route, { headers: cookie ? { cookie } : {}, redirect: 'manual' });
    htmlRep = await res.text();
    process.stdout.write(`  replika HTTP ${res.status}\n`);
  } catch (e) { console.log('  replika gagal:', String(e).slice(0, 120)); }

  const a = analisis(htmlLive, route);
  analisisArr.push(a);

  const mL = a.mainBytes ? mainOf(htmlLive) : '', mR = mainOf(htmlRep);
  const nL = norm(mL), nR = norm(mR);
  const ck = lcsCocok(nL.kelas, nR.kelas);
  const ct = lcsCocok(nL.teks, nR.teks);
  const pct = (x, total) => (x === null ? null : Math.round((x / Math.max(1, total)) * 100));

  const hasil = {
    route,
    live: { kelas: nL.kelas.length, teks: nL.teks.length, main: mL.length },
    rep: { kelas: nR.kelas.length, teks: nR.teks.length, main: mR.length },
    kelasCocok: ck ? `${ck.panjang}/${nL.kelas.length} (${pct(ck.panjang, nL.kelas.length)}%)` : 'terlalu besar',
    teksCocok: ct ? `${ct.panjang}/${nL.teks.length} (${pct(ct.panjang, nL.teks.length)}%)` : 'terlalu besar',
  };
  console.log('  live  :', JSON.stringify(hasil.live), 'iframe:', a.iframes.length);
  console.log('  replika:', JSON.stringify(hasil.rep));
  console.log('  kelas cocok :', hasil.kelasCocok, '| teks cocok :', hasil.teksCocok);

  const teksHilang = [];
  if (ct) nL.teks.forEach((t, i) => { if (!ct.a.has(i) && teksHilang.length < 25) teksHilang.push(t.slice(0, 110)); });
  const teksLebih = [];
  if (ct) nR.teks.forEach((t, i) => { if (!ct.b.has(i) && teksLebih.length < 25) teksLebih.push(t.slice(0, 110)); });

  baris.push(`## ${route}`);
  baris.push(`- live-now : ${hasil.live.main} byte \`<main>\`, ${hasil.live.kelas} kelas, ${hasil.live.teks} simpul teks${a.iframes.length ? `, ${a.iframes.length} iframe` : ''}`);
  baris.push(`- replika  : ${hasil.rep.main} byte \`<main>\`, ${hasil.rep.kelas} kelas, ${hasil.rep.teks} simpul teks`);
  baris.push(`- urutan kelas cocok: **${hasil.kelasCocok}** · urutan teks cocok: **${hasil.teksCocok}**`);
  if (a.iframes.length) baris.push(`- iframe live: ${a.iframes.map((s) => `\`${s.slice(0, 120)}\``).join(', ')}`);
  if (teksHilang.length) {
    baris.push('', '<details><summary>teks LIVE yang tidak cocok di replika</summary>', '');
    teksHilang.forEach((t) => baris.push(`- ${t}`));
    baris.push('', '</details>');
  }
  if (teksLebih.length) {
    baris.push('', '<details><summary>teks REPLIKA yang tidak ada di live</summary>', '');
    teksLebih.forEach((t) => baris.push(`- ${t}`));
    baris.push('', '</details>');
  }
  baris.push('');
  ringkas.push({ route, ...hasil });
  fs.writeFileSync(path.join(DIR, '_analisis.json'), JSON.stringify(analisisArr, null, 2));
  process.stdout.write('\n');
}

const tabel = ['| Rute | Kelas cocok | Teks cocok | Catatan |', '|---|---|---|---|',
  ...ringkas.map((x) => {
    const a = analisisArr.find((y) => y.route === x.route);
    const cat = a?.iframes.length ? 'editor ONLYOFFICE di iframe' : '';
    return `| \`${x.route}\` | ${x.kelasCocok} | ${x.teksCocok} | ${cat} |`;
  })];
fs.writeFileSync(path.join(DIR, 'laporan-banding.md'), baris.slice(0, 4).concat(tabel, [''], baris.slice(4)).join('\n'));

// ---- ringkasan analisis live ----
const md = ['# Analisis LANGSUNG mantrariset.com', '', `Dibuat: ${new Date().toISOString()}`, '', 'Diambil langsung dari situs live (cookie sesi `.data/live-cookies.json`), bukan dari rekaman.', ''];
for (const a of analisisArr) {
  md.push(`## ${a.route}`, '', `- Judul dokumen: \`${a.title}\``, `- \`<main>\`: ${a.mainBytes} byte · ${a.mainTeks} simpul teks`, `- iframe: ${a.iframes.length ? a.iframes.map((s) => '`' + s.slice(0, 130) + '`').join(', ') : '—'}`);
  if (a.headings.length) md.push('', '**Judul/heading:**', ...a.headings.map((h) => `- h${h.level}: ${h.teks}`));
  if (a.tombol.length) md.push('', '**Tombol (aria-label/title):**', ...a.tombol.map((t) => `- ${t}`));
  if (a.forms.length) md.push('', '**Formulir:**', ...a.forms.map((f) => `- action=\`${f.action}\` inputs: ${f.inputs.map((i) => `${i.tag}:${i.name || i.type}`).join(', ')}`));
  md.push('', '**Teks (60 pertama):**', ...a.teksContoh.map((t) => `- ${t}`), '');
}
fs.writeFileSync(path.join(DIR, 'analisis-live.md'), md.join('\n'));

await browser.close();
console.log('\nSelesai.');
console.log('  ', path.join(DIR, 'analisis-live.md'));
console.log('  ', path.join(DIR, 'laporan-banding.md'));
