// PEREKAM AKTIVITAS LIVE — merekam apa saja yang user lakukan di mantrariset.com
// agar replika bisa disamakan (tampilan + alur + fungsi + teks).
//
// Yang direkam:
//   - navigasi (URL tiap perpindahan halaman)
//   - klik (tag, teks, selector, href)
//   - isian form (input/change; password disamarkan "***")
//   - submit form
//   - request & response API (xhr/fetch: method, URL, status, body JSON kecil)
//   - screenshot (tiap halaman termuat + tiap klik, fullPage)
//   - snapshot HTML penuh (page.content) tiap halaman termuat
//   - error konsol / pageerror
//
// Keluaran: docs/live-capture/aktivitas/<sesi-YYYYMMDD-HHMMSS>/
//   log.jsonl          -> semua event (klik/input/submit/nav/muat)
//   net.jsonl          -> semua request/response xhr/fetch
//   html/<seq>-<slug>.html
//   shots/<seq>-<slug>.png
//   ringkasan-akhir.md -> rekap rute & aksi saat dihentikan
//
// Cara pakai:
//   node scripts/rekam-aktivitas-live.mjs                 (mulai di /dashboard/member)
//   node scripts/rekam-aktivitas-live.mjs <url-awal>
//   node scripts/rekam-aktivitas-live.mjs --uji <url>     (mode uji: headless, ambil 1 screenshot lalu tutup)
//
// Login: jalankan `node scripts/login-live.mjs` lebih dulu (login di profil BERSIH, sebab Turnstile
// sering gagal di profil otomatis). Cookie disimpan ke `.data/live-cookies.json` dan dipasang
// otomatis oleh perekam ini begitu mulai. Tambahkan `--tanpa-login` bila ingin mode tamu.
// Hentikan: tutup jendela Edge, atau tekan Ctrl+C di konsol ini. Ringkasan ditulis saat berhenti.

import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const LIVE = 'https://mantrariset.com';
const PROFIL = path.resolve('.live-profile');
const AKAR = path.resolve('docs/live-capture/aktivitas');
// Cookie login live (dibuat oleh scripts/login-live.mjs) dipasang otomatis di awal.
const COOKIE_LOGIN = path.resolve('.data/live-cookies.json');

const argv = process.argv.slice(2);
const UJI = argv.includes('--uji');
const URL_AWAL = argv.find((a) => /^https?:\/\//.test(a)) || LIVE + '/dashboard/member';

const waktu = () => new Date().toISOString();
const stempel = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
};

const slugDari = (url) => {
  try {
    const u = new URL(url);
    const s = (u.pathname + (u.search ? '_' + u.search.slice(1, 40) : '')).replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return (s || 'beranda').slice(0, 80).toLowerCase();
  } catch {
    return 'halaman';
  }
};

const SESI = path.join(AKAR, stempel());
fs.mkdirSync(path.join(SESI, 'html'), { recursive: true });
fs.mkdirSync(path.join(SESI, 'shots'), { recursive: true });

const logPath = path.join(SESI, 'log.jsonl');
const netPath = path.join(SESI, 'net.jsonl');
const mutPath = path.join(SESI, 'mutasi.jsonl');
const tulisLog = (obj) => { try { fs.appendFileSync(logPath, JSON.stringify(obj) + '\n'); } catch {} };
const tulisNet = (obj) => { try { fs.appendFileSync(netPath, JSON.stringify(obj) + '\n'); } catch {} };
const tulisMut = (obj) => { try { fs.appendFileSync(mutPath, JSON.stringify(obj) + '\n'); } catch {} };

let seq = 0;
const urut = () => String(++seq).padStart(4, '0');

// Ringkasan runtime
const ruteDilihat = new Set();
const aksi = [];
const endpoint = new Map();
let nKlik = 0, nInput = 0, nNav = 0, nShots = 0, nMutasi = 0;

// Antrean agar screenshot/snapshot tidak tumpang tindih
let rantai = Promise.resolve();
const antre = (fn) => (rantai = rantai.then(fn).catch(() => {}));

// Skrip yang disuntikkan ke tiap dokumen: perekam klik/input/submit.
// Memanggil window.__rekam (disediakan exposeFunction).
function pasangPerekam() {
  if (window.__mrRekamTerpasang) return;
  window.__mrRekamTerpasang = true;
  const kirim = (ev) => { try { window.__rekam(JSON.stringify(ev)); } catch (e) {} };
  const ringkas = (el) => {
    if (!el || el.nodeType !== 1) return { tag: '?', sel: '?', teks: '', href: '', aria: '', peran: '' };
    const teks = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 140);
    let sel = el.tagName.toLowerCase();
    if (el.id) sel += '#' + el.id;
    else if (el.getAttribute && el.getAttribute('data-testid')) sel += `[data-testid="${el.getAttribute('data-testid')}"]`;
    else if (el.name) sel += `[name="${el.name}"]`;
    else if (el.className && typeof el.className === 'string') {
      const c = el.className.split(/\s+/).filter(Boolean).slice(0, 3).join('.');
      if (c) sel += '.' + c;
    }
    const a = el.closest ? el.closest('a') : null;
    const href = (el.getAttribute && el.getAttribute('href')) || (a && a.getAttribute('href')) || '';
    const aria = (el.getAttribute && el.getAttribute('aria-label')) || '';
    const peran = (el.getAttribute && (el.getAttribute('role') || el.getAttribute('type'))) || '';
    return { tag: el.tagName.toLowerCase(), sel, teks, href, aria: String(aria), peran: String(peran) };
  };
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? (e.target.closest('button,a,[role="button"],summary,input[type="submit"],label') || e.target) : e.target;
    kirim({ t: 'klik', w: Date.now(), url: location.href, target: ringkas(el) });
  }, true);
  document.addEventListener('submit', (e) => {
    kirim({ t: 'submit', w: Date.now(), url: location.href, target: ringkas(e.target) });
  }, true);
  let tm = null;
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (!el) return;
    clearTimeout(tm);
    tm = setTimeout(() => {
      let nilai = el.value;
      if (el.type === 'password') nilai = '***';
      kirim({ t: 'input', w: Date.now(), url: location.href, target: ringkas(el), nilai: String(nilai ?? '').slice(0, 200) });
    }, 600);
  }, true);
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (!el) return;
    let nilai = el.value;
    if (el.type === 'password') nilai = '***';
    kirim({ t: 'ubah', w: Date.now(), url: location.href, target: ringkas(el), nilai: String(nilai ?? '').slice(0, 200) });
  }, true);
  // Navigasi SPA (Next.js): pushState/replaceState/popstate TIDAK memicu 'load'.
  const kirimRute = () => kirim({ t: 'rute', w: Date.now(), url: location.href });
  for (const m of ['pushState', 'replaceState']) {
    try {
      const asli = history[m];
      history[m] = function (...a) { const r = asli.apply(this, a); kirimRute(); return r; };
    } catch (e) {}
  }
  window.addEventListener('popstate', kirimRute);
  window.addEventListener('hashchange', kirimRute);

  // --- Mutasi DOM: rekam perubahan keadaan halaman (modal, toast, tab aktif, badge, teks) ---
  try {
    const ringkasUbah = (el) => {
      if (!el || el.nodeType !== 1) {
        if (el && el.nodeType === 3) {
          const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
          return t ? { teks: t.slice(0, 120) } : null;
        }
        return null;
      }
      const o = { tag: el.tagName.toLowerCase() };
      if (el.id) o.id = el.id;
      const cls = String(el.className || '').split(/\s+/).filter(Boolean).slice(0, 4);
      if (cls.length) o.kls = cls.join(' ');
      const peran = el.getAttribute && (el.getAttribute('role') || el.getAttribute('data-state') || el.getAttribute('aria-expanded'));
      if (peran) o.peran = String(peran).slice(0, 40);
      const t = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) o.teks = t.slice(0, 120);
      return o;
    };
    let antriMut = [];
    const sampah = (n) => !!(n && n.nodeType === 1 && /^(SCRIPT|LINK|STYLE|META|NOSCRIPT|TEMPLATE)$/.test(n.tagName));
    const obs = new MutationObserver((daftar) => {
      for (const m of daftar) {
        if (m.target && m.target.nodeType === 1 && document.head && (m.target === document.head || document.head.contains(m.target))) continue;
        if (m.target && m.target.nodeType === 1 && sampah(m.target)) continue;
        const dasar = { w: Date.now(), url: location.href, jenis: m.type };
        if (m.type === 'childList') {
          const tambah = [...m.addedNodes].filter((n) => !sampah(n)).map(ringkasUbah).filter(Boolean).slice(0, 3);
          const buang = [...m.removedNodes].filter((n) => !sampah(n)).map(ringkasUbah).filter(Boolean).slice(0, 3);
          if (!tambah.length && !buang.length) continue;
          dasar.tambah = tambah;
          if (buang.length) dasar.buang = buang;
          dasar.induk = m.target && m.target.nodeType === 1 ? (m.target.tagName.toLowerCase() + (m.target.id ? '#' + m.target.id : '')) : null;
        } else if (m.type === 'attributes') {
          if (!/^(class|aria-expanded|aria-hidden|aria-selected|data-state|data-aktif|hidden|open|style)$/.test(m.attributeName || '')) continue;
          dasar.el = ringkasUbah(m.target);
          dasar.atribut = m.attributeName;
          dasar.nilai = String((m.target.getAttribute && m.target.getAttribute(m.attributeName)) || '').slice(0, 120);
        } else {
          dasar.el = ringkasUbah(m.target.parentElement || m.target);
        }
        antriMut.push(dasar);
        if (antriMut.length >= 60) { kirim({ t: 'mutasi', w: Date.now(), url: location.href, ubah: antriMut.splice(0, 60) }); }
      }
    });
    const mulai = () => {
      try { obs.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }); } catch (e) {}
    };
    if (document.documentElement) mulai(); else document.addEventListener('DOMContentLoaded', mulai, { once: true });
    setInterval(() => { if (antriMut.length) kirim({ t: 'mutasi', w: Date.now(), url: location.href, ubah: antriMut.splice(0, 60) }); }, 400);
  } catch (e) {}
}

async function ambilSnapshot(page, label) {
  const id = urut();
  const url = page.url();
  const slug = slugDari(url);
  const nama = `${id}-${slug}`;
  try {
    const html = await page.content();
    fs.writeFileSync(path.join(SESI, 'html', `${nama}.html`), html);
  } catch {}
  try {
    await page.screenshot({ path: path.join(SESI, 'shots', `${nama}.png`), fullPage: true });
    nShots++;
  } catch {}
  tulisLog({ t: 'muat', w: Date.now(), url, label, html: `html/${nama}.html`, shot: `shots/${nama}.png` });
  return nama;
}

async function main() {
  fs.mkdirSync(PROFIL, { recursive: true });
  console.log('=== PEREKAM AKTIVITAS LIVE ===');
  console.log('Sesi keluaran :', SESI);
  console.log('Profil browser :', PROFIL);
  console.log('URL awal      :', URL_AWAL);
  console.log(UJI ? '(MODE UJI: headless, 1 screenshot lalu tutup)' : '(headful — silakan login & demokan fitur)');
  console.log('');

  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: UJI,
    userDataDir: PROFIL,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,960', '--lang=id-ID'],
    defaultViewport: { width: 1440, height: 960 },
  });

  const page = await browser.newPage();

  // --- Pasang cookie login live (bila ada) supaya langsung masuk sebagai user login,
  //     tanpa perlu menembus Turnstile (yang sering gagal di profil otomatis). ---
  if (!argv.includes('--tanpa-login') && fs.existsSync(COOKIE_LOGIN)) {
    try {
      const cookies = JSON.parse(fs.readFileSync(COOKIE_LOGIN, 'utf8'));
      await page.setCookie(...cookies);
      const ada = (await page.cookies('https://mantrariset.com')).some((c) => /session-token/.test(c.name));
      console.log('Cookie login dipasang :', cookies.length, 'keping — sesi', ada ? 'ADA' : 'TIDAK ADA');
    } catch (e) {
      console.log('Catatan: gagal memasang cookie login:', String(e).slice(0, 120));
    }
  } else if (fs.existsSync(COOKIE_LOGIN) === false) {
    console.log('Catatan: belum ada .data/live-cookies.json — jalankan "node scripts\\login-live.mjs" agar login otomatis.');
  }

  await page.exposeFunction('__rekam', (json) => {
    let ev;
    try { ev = JSON.parse(json); } catch { return; }
    ev.hrefHalaman = page.url();
    if (ev.t === 'mutasi') { nMutasi += (ev.ubah || []).length; tulisMut(ev); return; }
    tulisLog(ev);
    if (ev.t === 'klik') {
      nKlik++;
      aksi.push({ jenis: 'klik', url: ev.url, teks: ev.target?.teks || ev.target?.aria || ev.target?.sel, href: ev.target?.href || '' });
      // screenshot hasil klik (debounce via antrean)
      antre(() => new Promise((r) => setTimeout(r, 900)).then(() => ambilSnapshot(page, 'setelah-klik').catch(() => {})).then(r));
    } else if (ev.t === 'input' || ev.t === 'ubah') {
      nInput++;
      aksi.push({ jenis: ev.t, url: ev.url, teks: ev.target?.teks || ev.target?.sel, nilai: ev.nilai });
    } else if (ev.t === 'submit') {
      aksi.push({ jenis: 'submit', url: ev.url, teks: ev.target?.sel || '' });
    } else if (ev.t === 'rute') {
      // Navigasi SPA: catat rute + snapshot setelah konten dimuat
      nNav++;
      ruteDilihat.add(ev.url);
      aksi.push({ jenis: 'rute', url: ev.url, teks: '' });
      antre(() => new Promise((r) => setTimeout(r, 1300)).then(() => ambilSnapshot(page, 'rute-spa').catch(() => {})));
    }
  });

  // Perekam klik/input disuntik sebelum dokumen jalan (bertahan lintas navigasi).
  await page.evaluateOnNewDocument(pasangPerekam);

  // Network: request + response xhr/fetch
  page.on('request', (req) => {
    const t = req.resourceType();
    if (t !== 'xhr' && t !== 'fetch') return;
    tulisNet({ arah: 'req', w: Date.now(), method: req.method(), url: req.url(), post: (req.postData() || '').slice(0, 4000), tipe: t });
    try {
      const u = new URL(req.url());
      endpoint.set(req.method() + ' ' + u.pathname, (endpoint.get(req.method() + ' ' + u.pathname) || 0) + 1);
    } catch {}
  });
  page.on('response', async (res) => {
    const req = res.request();
    const t = req.resourceType();
    if (t !== 'xhr' && t !== 'fetch') return;
    let isi = '';
    try {
      const ct = res.headers()['content-type'] || '';
      if ((ct.includes('json') || ct.includes('text')) && res.status() < 400) {
        const teks = await res.text();
        if (teks && teks.length < 200000) isi = teks.slice(0, 20000);
      }
    } catch {}
    tulisNet({ arah: 'res', w: Date.now(), status: res.status(), url: res.url(), isi });
  });

  page.on('console', (m) => {
    if (m.type() === 'error') tulisLog({ t: 'error-konsol', w: Date.now(), url: page.url(), teks: m.text().slice(0, 500) });
  });
  page.on('pageerror', (e) => tulisLog({ t: 'error-halaman', w: Date.now(), url: page.url(), teks: String(e).slice(0, 500) }));

  // Tiap halaman termuat → snapshot
  page.on('framenavigated', (frame) => {
    if (frame !== page.mainFrame()) return;
    const url = frame.url();
    if (!url || url === 'about:blank') return;
    nNav++;
    ruteDilihat.add(url);
    tulisLog({ t: 'navigasi', w: Date.now(), url });
  });
  page.on('load', () => {
    antre(() => new Promise((r) => setTimeout(r, 900)).then(() => ambilSnapshot(page, 'halaman-muat')));
  });

  try {
    await page.goto(URL_AWAL, { waitUntil: 'domcontentloaded', timeout: 60000 });
  } catch (e) {
    console.log('Catatan: goto awal gagal/timeout, lanjut (mungkin perlu login manual):', String(e).slice(0, 150));
  }

  if (UJI) {
    await new Promise((r) => setTimeout(r, 3500));
    await ambilSnapshot(page, 'uji');
    // Uji tangkap klik: klik tautan/internal pertama yang terlihat (read-only, aman).
    try {
      const siap = await page.evaluate(() => {
        const a = [...document.querySelectorAll('a[href]')].find((x) => x.offsetParent !== null && !/^(javascript:|#|mailto:|tel:)/.test(x.getAttribute('href') || ''));
        if (!a) return false;
        a.setAttribute('data-uji-klik', '1');
        return true;
      });
      if (siap) {
        await page.click('a[data-uji-klik="1"]').catch(() => {});
        await new Promise((r) => setTimeout(r, 3000));
        await ambilSnapshot(page, 'uji-klik');
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
    await browser.close();
    tulisRingkasan();
    console.log('\nMODE UJI selesai. Snapshot di:', SESI);
    console.log(`Tertangkap -> klik: ${nKlik}, navigasi: ${nNav}, screenshot: ${nShots}`);
    return;
  }

  // Cek status login agar jelas di konsol
  try {
    const st = await page.evaluate(() => {
      const t = document.body?.innerText || '';
      return { tamu: t.includes('Mode Tamu'), dedi: t.includes('Dedi'), url: location.href };
    });
    console.log(st.tamu ? 'STATUS: MODE TAMU (belum login) — jalankan scripts\\login-live.mjs lalu mulai ulang perekam.' : `STATUS: sudah login (${st.url})`);
  } catch {}

  console.log('Browser terbuka. Silakan DEMONSTRASIKAN semua fitur sekarang.');
  console.log('Perekaman berjalan otomatis. Tutup jendela Edge atau tekan Ctrl+C untuk berhenti.\n');
  // Tunggu sampai browser ditutup user.
  const selesai = new Promise((resolve) => {
    browser.on('disconnected', resolve);
    process.on('SIGINT', async () => {
      try { await browser.close(); } catch {}
      resolve();
    });
  });
  await selesai;
  tulisRingkasan();
  console.log('\nPerekaman selesai. Ringkasan:', path.join(SESI, 'ringkasan-akhir.md'));
}

function tulisRingkasan() {
  const baris = [];
  baris.push('# Ringkasan rekaman aktivitas live');
  baris.push('');
  baris.push(`- Sesi: \`${path.basename(SESI)}\``);
  baris.push(`- Selesai: ${waktu()}`);
  baris.push(`- Navigasi: ${nNav} · Klik: ${nKlik} · Input: ${nInput} · Screenshot: ${nShots} · Perubahan DOM: ${nMutasi}`);
  baris.push('');
  baris.push('## Rute yang dikunjungi');
  for (const r of [...ruteDilihat]) baris.push(`- ${r}`);
  baris.push('');
  baris.push('## Aksi (klik/input) berurutan');
  aksi.slice(0, 500).forEach((a, i) => {
    const v = a.nilai ? ` = "${a.nilai}"` : '';
    baris.push(`${i + 1}. [${a.jenis}] ${a.teks || ''}${v}${a.href ? ' → ' + a.href : ''}  (${a.url})`);
  });
  baris.push('');
  baris.push('## Endpoint API dipanggil');
  for (const [k, n] of [...endpoint.entries()].sort((a, b) => b[1] - a[1])) baris.push(`- ${n}× ${k}`);
  try { fs.writeFileSync(path.join(SESI, 'ringkasan-akhir.md'), baris.join('\n')); } catch {}
}

main().catch((e) => {
  console.error('Gagal:', e);
  process.exit(1);
});