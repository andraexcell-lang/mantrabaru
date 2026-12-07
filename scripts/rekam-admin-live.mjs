/**
 * rekam-admin-live.mjs — enumerasi & rekam PANEL ADMIN dari live (mantrariset.com).
 *
 * STATUS: disiapkan & menunggu material. Skrip ini TIDAK menebak isi panel admin;
 * ia baru bekerja setelah Anda memberi kredensial admin live yang VALID (atau
 * setelah kita tahu rutenya). Jalankan HANYA dengan akun admin live.
 *
 * Yang dilakukan skrip:
 *   1) login ke live memakai Edge headful (Turnstile lolos) -> dapat cookie sesi.
 *   2) menyisir daftar calon rute admin  +  crawl semua tautan internal dari
 *      /dashboard (BFS), mencatat status tiap rute (200 / redirect / 404).
 *   3) merekam SETIAP halaman yang benar-benar ada & tampak UI admin:
 *        docs/live-capture/admin-<slug>.html      (HTML penuh -> bahan uji)
 *        public/rekaman/halaman/admin-<slug>.html (potongan <main> bersih,
 *                                                  siap di-inject pola rekaman)
 *   4) mencetak ringkasan: rute ada / redirect / 404 + penanda menu yang ketemu.
 *
 * Kredensial (pilih salah satu):
 *   a) env :  ADMIN_EMAIL=... ADMIN_PASS=...  node scripts/rekam-admin-live.mjs
 *   b) file:  admin-live.txt   (baris 1 = email, baris 2 = kata sandi)
 *
 * Opsi:
 *   --rencana   cetak daftar calon rute lalu keluar (tanpa membuka browser)
 *   --browser   rekam page.content() apa adanya (bukan fetch HTML server)
 *   --tinjau    hanya LAPOR (tidak menulis rekaman / _admin-scan.json) — aman untuk validasi
 *
 * Setelah rekaman terkumpul, langkah perakitan (dijelaskan di WORKLOG §7v):
 *   - buat rute /dashboard/admin/** yang DIJAGA ROLE (admin lihat panel;
 *     non-admin tetap 307 -> /dashboard/member supaya perilaku member = live),
 *   - inject <main> via bacaRekamanHalaman('admin-<slug>'),
 *   - jalankan ulang seluruh uji (cek-halaman 202/0, --body 192/10, smoke 90/90,
 *     cek-jalur 0 masalah, uji-admin 13/13).
 */
import fs from 'node:fs';
import path from 'node:path';

const LIVE = 'https://mantrariset.com';
const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const UA =
  process.env.UA ||
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

const RENCANA = process.argv.includes('--rencana');
const BROWSER = process.argv.includes('--browser');
const TINJAU = process.argv.includes('--tinjau'); // lapor saja, JANGAN tulis file (aman untuk validasi)

/** Calon rute admin (dari audit §7r + pola umum) — murni untuk disisir, bukan asumsi UI. */
const CALON = [
  '/dashboard/admin',
  '/dashboard/admin/pengguna',
  '/dashboard/admin/transaksi',
  '/dashboard/admin/moderasi',
  '/dashboard/admin/pencairan',
  '/dashboard/admin/kelola',
  '/dashboard/admin/institusi',
  '/dashboard/admin/voucher',
  '/dashboard/admin/kupon',
  '/dashboard/admin/langganan',
  '/dashboard/admin/komunitas',
  '/dashboard/superadmin',
  '/dashboard/owner',
  '/dashboard/panel',
  '/admin',
  '/admin/pengguna',
  '/panel',
  '/manage',
  '/backend',
  '/cp',
  '/superadmin',
  '/admin-dashboard',
  '/d',
  '/d/admin',
  '/dasbor',
  '/root-admin',
];

/** Penanda UI admin yang muncul di SSR (dipakai untuk menilai "ini panel admin"). */
const PENANDA = [
  'Pengguna',
  'Transaksi',
  'Moderasi',
  'Pencairan',
  'Kelola',
  'Institusi',
  'Voucher',
  'Kupon',
  'Langganan',
  'Komunitas',
  'Admin',
  'Dashboard Admin',
  'Panel',
];

const akar = process.cwd();
const dirCapture = path.join(akar, 'docs', 'live-capture');
const dirRekaman = path.join(akar, 'public', 'rekaman', 'halaman');

// ---------- util HTML ----------
function isiBody(html) {
  const m = html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  return m ? m[1] : html;
}
function isiMain(html) {
  const m = html.match(/<main\b([^>]*)>([\s\S]*?)<\/main>/i);
  return m ? { attr: m[1], isi: m[2] } : null;
}
function buangBlok(html, tag, uji) {
  const buka = new RegExp('<' + tag + '\\b([^>]*)>', 'gi');
  let hasil = '';
  let pos = 0;
  let m;
  while ((m = buka.exec(html))) {
    if (m.index < pos) continue;
    if (!uji(m[1] || '')) continue;
    const re = new RegExp('</?' + tag + '\\b[^>]*>', 'gi');
    re.lastIndex = m.index + m[0].length;
    let dalam = 1;
    let akhir = html.length;
    let t;
    while ((t = re.exec(html))) {
      if (/^<\//.test(t[0])) dalam -= 1;
      else dalam += 1;
      if (dalam === 0) {
        akhir = t.index + t[0].length;
        break;
      }
    }
    hasil += html.slice(pos, m.index);
    pos = akhir;
    buka.lastIndex = akhir;
  }
  hasil += html.slice(pos);
  return hasil;
}
function bersihkan(html) {
  let s = html;
  s = s.replace(/<script\b[\s\S]*?<\/script>/gi, '');
  s = buangBlok(s, 'noscript', () => true);
  s = buangBlok(s, 'div', (a) => /(^|\s)hidden(=|\s|$)/.test(a));
  s = buangBlok(s, 'section', (a) => /aria-label="Notifications/.test(a));
  s = buangBlok(s, 'template', () => true);
  return s.trim();
}
const slugDari = (p) =>
  p
    .replace(/^\//, '')
    .replace(/[?&=]/g, '-')
    .replace(/[^a-z0-9/-]/gi, '')
    .replace(/\//g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '') || 'akar';
const teks = (s) =>
  s
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const skorPenanda = (html) => {
  const t = teks(html);
  return PENANDA.filter((p) => new RegExp('\\b' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(t)).length;
};

// ---------- kredensial ----------
function muatKredensial() {
  let email = process.env.ADMIN_EMAIL || '';
  let pass = process.env.ADMIN_PASS || '';
  if ((!email || !pass) && fs.existsSync(path.join(akar, 'admin-live.txt'))) {
    const b = fs.readFileSync(path.join(akar, 'admin-live.txt'), 'utf8').split(/\r?\n/);
    email = email || (b[0] || '').trim();
    pass = pass || (b[1] || '').trim();
  }
  return { email, pass };
}

// ---------- rencana ----------
if (RENCANA) {
  console.log('Calon rute admin yang akan disisir (' + CALON.length + '):');
  console.log(CALON.join('\n'));
  console.log('\n(plus crawl BFS semua tautan internal /dashboard saat dijalankan dengan kredensial)');
  process.exit(0);
}

const { email, pass } = muatKredensial();
if (!email || !pass) {
  console.error(
    [
      'KREDENSIAL ADMIN BELUM ADA.',
      'Kirim salah satu:',
      '  (a) env  : ADMIN_EMAIL=... ADMIN_PASS=... node scripts/rekam-admin-live.mjs',
      '  (b) file : admin-live.txt  (baris 1 = email, baris 2 = kata sandi)',
      'Tanpa kredensial admin live yang valid, skrip ini tidak bisa (dan tidak boleh) menebak isi panel.',
    ].join('\n')
  );
  process.exit(1);
}

// ---------- login live (headful, Turnstile) ----------
async function masukBrowser() {
  const { default: puppeteer } = await import('puppeteer-core');
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: false,
    args: ['--no-sandbox', '--disable-blink-features=AutomationControlled', '--window-size=1440,1600'],
    defaultViewport: { width: 1440, height: 1600 },
  });
  const page = await browser.newPage();
  await page.goto(LIVE + '/login', { waitUntil: 'networkidle2', timeout: 90000 });
  await page.waitForSelector('#email', { timeout: 30000 });
  await page.type('#email', email, { delay: 10 });
  await page.type('#password', pass, { delay: 10 });
  for (let i = 0; i < 40; i++) {
    const t = await page.evaluate(() => {
      const el = document.querySelector('input[name="cf-turnstile-response"]');
      return el ? el.value : '';
    });
    if (t) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 60000 }).catch(() => {}),
    page.click('button[type=submit]'),
  ]);
  await new Promise((r) => setTimeout(r, 2500));
  const url = page.url();
  const kue = await page.cookies(LIVE);
  const ua = await page.evaluate(() => navigator.userAgent);
  const gagalLogin = /\/login/i.test(url);
  console.log('>> login live:', gagalLogin ? 'GAGAL (masih di /login)' : 'OK', '| mendarat di', url, '| cookie:', kue.length);
  if (gagalLogin) {
    await browser.close();
    throw new Error('Login admin live gagal — periksa email/kata sandi (Turnstile lolos di mode headful).');
  }
  return { browser, page, ua, kue: kue.map((c) => `${c.name}=${c.value}`).join('; '), mendarat: url.replace(LIVE, '') || '/' };
}

fs.mkdirSync(dirCapture, { recursive: true });
fs.mkdirSync(dirRekaman, { recursive: true });

const sesi = await masukBrowser();
const H = { 'user-agent': sesi.ua || UA, accept: 'text/html', 'accept-language': 'id-ID,id;q=0.9', cookie: sesi.kue };

const tercatat = [];
const redirect = [];
const hilang = [];
const lain = [];
const seen = new Set();

/** Ambil & nilai satu rute. */
async function periksa(p) {
  if (seen.has(p)) return;
  seen.add(p);
  let r;
  try {
    r = await fetch(LIVE + p, { headers: H, redirect: 'manual' });
  } catch (e) {
    lain.push({ p, err: String(e.message || e).slice(0, 80) });
    return;
  }
  const ct = r.headers.get('content-type') || '';
  const loc = r.headers.get('location') || '';
  if (r.status >= 300 && r.status < 400) {
    redirect.push({ p, status: r.status, loc });
    console.log(`  ${r.status} ${p} -> ${loc}`);
    return;
  }
  if (r.status === 404) {
    hilang.push(p);
    console.log(`  404 ${p}`);
    return;
  }
  if (r.status !== 200 || !ct.includes('text/html')) {
    lain.push({ p, status: r.status, ct });
    console.log(`  ${r.status} ${p} (${ct})`);
    return;
  }
  let html;
  if (BROWSER) {
    await sesi.page.goto(LIVE + p, { waitUntil: 'networkidle2', timeout: 90000 }).catch(() => {});
    await new Promise((x) => setTimeout(x, 500));
    html = await sesi.page.content();
  } else {
    html = await r.text();
  }
  const skor = skorPenanda(html);
  const tampakAdmin = skor >= 2 || /\/(admin|panel|manage|backend|superadmin|owner)\b/i.test(p);
  const slug = 'admin-' + slugDari(p);
  if (tampakAdmin) {
    const main = isiMain(bersihkan(isiBody(html)));
    const potong = main ? bersihkan(main.isi) : bersihkan(isiBody(html));
    if (!TINJAU) {
      fs.writeFileSync(path.join(dirRekaman, slug + '.html'), potong);
      fs.writeFileSync(path.join(dirCapture, slug + '.html'), html);
    }
    tercatat.push({ p, slug, skor, byte: potong.length, main: !!main, ditulis: !TINJAU });
    console.log(
      `  200 ${p}  [ADMIN? skor=${skor}] ${TINJAU ? '(TINJAU — tidak ditulis)' : '-> public/rekaman/halaman/' + slug + '.html'} (${potong.length} B${main ? ', main' : ', body'})`
    );
  } else {
    lain.push({ p, status: 200, skor });
    console.log(`  200 ${p}  [bukan admin, skor=${skor}]`);
  }
  // crawl tautan internal /dashboard
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const np = m[1];
    if (!np.startsWith('/dashboard')) continue;
    if (np.startsWith('/api') || np.startsWith('/_next')) continue;
    if (!seen.has(np) && CALON.length + seen.size < 400) CALON.push(np);
  }
}

console.log('\n== Menyisir rute admin ==');
for (const p of CALON) await periksa(p);

// selalu intip apa yang admin lihat di /dashboard (halaman pendaratan)
console.log('\n== Halaman pendaratan admin ==');
await periksa('/dashboard');

const pindai = JSON.stringify({ mendarat: sesi.mendarat, tercatat, redirect, hilang, lain }, null, 1);
if (TINJAU) console.log('\n(TINJAU) tidak menulis _admin-scan.json / rekaman.');
else fs.writeFileSync(path.join(akar, 'docs', 'live-capture', '_admin-scan.json'), pindai);

console.log('\n================ RINGKASAN ================');
console.log('mendarat admin   :', sesi.mendarat);
console.log('halaman DIREKAM  :', tercatat.length);
for (const t of tercatat) console.log(`  ${t.p}  -> admin-${slugDari(t.p)}.html  (skor ${t.skor}, ${t.byte} B)`);
console.log('redirect         :', redirect.length);
for (const d of redirect) console.log(`  ${d.p} -> ${d.loc} (${d.status})`);
console.log('404              :', hilang.length, hilang.join(' '));
console.log('lain-lain        :', lain.length);
console.log('scan lengkap     :', TINJAU ? '(TINJAU — tidak ditulis)' : 'docs/live-capture/_admin-scan.json');
console.log('==========================================');

await sesi.browser.close();
