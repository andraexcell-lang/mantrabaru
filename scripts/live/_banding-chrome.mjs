// Harness banding CHROME (nav/footer/sidebar) tanpa build/server.
// Merender layout asli (layout.js-nya dipanggil langsung), main dikosongkan,
// lalu dibandingkan dengan isi <body> capture yang isi <main>-nya juga dikosongkan.
// Kerangka root layout (hidden div Next, noscript pixel, Toaster section,
// next-route-announcer) dibuang dari capture.
//
// Pakai:
//   node scripts/live/_banding-chrome.mjs publik beranda [--dump] [--maks 8]
//   node scripts/live/_banding-chrome.mjs dasbor dashboard__member [--user dedibusro5@gmail.com]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import Module from 'node:module';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');
const DIR = path.join(ROOT, 'docs', 'live-capture');
const require = createRequire(import.meta.url);

const mode = process.argv[2];
const nama = (process.argv[3] || '').replace(/\.html$/, '');
const dump = process.argv.includes('--dump');
const MAKS = Number((process.argv.find((a) => a.startsWith('--maks')) || '--maks=8').split('=')[1] || 8);
const userArg = (process.argv.find((a) => a.startsWith('--user')) || '--user=dedibusro5@gmail.com').split('=')[1];
if (!['publik', 'dasbor', 'mandiri'].includes(mode) || !nama) {
  console.error('pakai: node scripts/live/_banding-chrome.mjs publik|dasbor|mandiri <nama-capture> [path-page] [--dump] [--maks N] [--user email]');
  process.exit(1);
}

// ---- stub next/* + getCurrentUser ----
const stubDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mr-chrome-'));
const mk = (f, code) => { const p = path.join(stubDir, f); fs.writeFileSync(p, code); return p; };
const linkStub = mk('next-link.js', "module.exports={__esModule:true,default:function Link(p){return global.React.createElement('a',{href:p.href,className:p.className,children:p.children})}};");
const navStub = mk('next-navigation.js', "module.exports={useRouter:()=>({push(){},refresh(){},replace(){}}),usePathname:()=>globalThis.__MR_PATH__||'/',useSearchParams:()=>new URLSearchParams(),useParams:()=>({}),redirect:()=>{}};");
const imgStub = mk('next-image.js', "module.exports={__esModule:true,default:function Img(p){return global.React.createElement('img',p)} };");
const authStub = mk('auth.js', "const real=require(" + JSON.stringify(path.join(SRC, 'lib', 'auth.js')) + ");module.exports=Object.assign({},real,{getCurrentUser:async()=>globalThis.__MR_USER__||null});");
const STUBS = { 'next/link': linkStub, 'next/navigation': navStub, 'next/image': imgStub, 'next/script': linkStub, '@/lib/auth.js': authStub };

const EXT = ['', '.js', '.jsx', '.json', '/index.js', '/index.jsx'];
function resolveAlias(file) { for (const e of EXT) { const c = file + e; if (fs.existsSync(c)) return c; } return file; }

require('sucrase/register');

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (STUBS[request]) return STUBS[request];
  if (request.startsWith('@/')) return resolveAlias(path.join(SRC, request.slice(2)));
  return origResolve.call(this, request, ...args);
};

const React = require('react');
globalThis.React = React;
const { renderToStaticMarkup, renderToString } = require('react-dom/server');

// ---- norm sama dgn cek-halaman.mjs ----
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');

// ---- kerangka root layout / Next yang dibuang dari capture ----
function buangKerangka(html) {
  return bersih(html)
    .replace(/<div hidden="">[\s\S]*?<\/div>/, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>/, '')
    .replace(/<section aria-label="Notifications alt\+T"[\s\S]*?<\/section>/, '')
    .replace(/<next-route-announcer[\s\S]*?<\/next-route-announcer>/, '');
}
const bodyOf = (h) => h.match(/<body\b[^>]*>([\s\S]*?)<\/body>/)?.[1] || '';
const kosongkanMain = (h) => h.replace(/<main\b[^>]*>[\s\S]*?<\/main>/, (w) => w.replace(/(<main\b[^>]*>)[\s\S]*$/, '$1</main>'));

// ---- page content kosong: <main> dirender oleh layout ----
const layoutRel = mode === 'publik' ? 'src/app/(marketing)/layout.js' : 'src/app/dashboard/layout.js';
globalThis.__MR_PATH__ = mode === 'publik' ? (nama === 'beranda' ? '/' : '/' + nama.replace(/__/g, '/')) : '/' + nama.replace(/__/g, '/');

if (mode === 'dasbor') {
  const db = JSON.parse(fs.readFileSync(path.join(ROOT, '.data', 'db.json'), 'utf8'));
  const u = (db.users || []).find((x) => x.email === userArg);
  if (!u) { console.error('user tidak ada di .data/db.json:', userArg); process.exit(1); }
  globalThis.__MR_USER__ = { id: u.id, nama: u.nama, email: u.email, role: u.role };
}

const layout = require(path.join(ROOT, layoutRel));
let tree;
if (mode === 'mandiri') {
  const pageRel = process.argv.find((a) => !a.startsWith('--') && a.endsWith('.js'));
  if (!pageRel) { console.error('mode mandiri butuh path-page (contoh: src/app/daftar/page.js)'); process.exit(1); }
  const pageMod = require(path.resolve(ROOT, pageRel));
  tree = React.createElement(pageMod.default || pageMod.Page || pageMod);
  console.log('== MANDIRI ' + pageRel);
} else {
  tree = await layout.default({ children: null });
}
let html = '';
try { html = renderToStaticMarkup(tree); } catch (e) { console.log('render static gagal:', e.message); }
let html2 = '';
try { html2 = renderToString(tree); } catch (e) { console.log('render tostring gagal:', e.message); }

const live = buangKerangka(fs.readFileSync(path.join(DIR, nama + '.html'), 'utf8'));
const mq = norm(kosongkanMain(bodyOf(live)));
const acuan = html2 || html;
const rq = norm(acuan);
const dk = [], dt = [];
for (let i = 0; i < Math.max(mq.kelas.length, rq.kelas.length); i++) if (mq.kelas[i] !== rq.kelas[i]) dk.push(i);
for (let i = 0; i < Math.max(mq.teks.length, rq.teks.length); i++) if (mq.teks[i] !== rq.teks[i]) dt.push(i);
// pembanding kedua (renderToStaticMarkup): hanya dilaporkan, bukan acuan
const sq = html2 ? norm(html) : null;
let sd = -1;
if (sq) { for (let i = 0; i < Math.max(mq.teks.length, sq.teks.length); i++) if (mq.teks[i] !== sq.teks[i]) { sd = i; break; } }
console.log(`== CHROME ${mode} ${nama} <- ${layoutRel} (${globalThis.__MR_PATH__})`);
console.log(`live ${mq.kelas.length} kelas/${mq.teks.length} teks | replika ${rq.kelas.length} kelas/${rq.teks.length} teks`);
console.log(`beda: kelas ${dk.length} (pertama #${dk[0] ?? '-'}), teks ${dt.length} (pertama #${dt[0] ?? '-'}) -> ${dk.length || dt.length ? 'BEDA' : 'IDENTIK'}`);
if (sq) console.log(`(info) static: teks pertama beda #${sd}`);
for (const i of dk.slice(0, MAKS)) console.log(`  kelas#${i}\n    live   : ${JSON.stringify((mq.kelas[i] || '(habis)').slice(0, 200))}\n    replika: ${JSON.stringify((rq.kelas[i] || '(habis)').slice(0, 200))}`);
for (const i of dt.slice(0, MAKS)) console.log(`  teks#${i}  live=${JSON.stringify((mq.teks[i] || '(habis)').slice(0, 120))}  replika=${JSON.stringify((rq.teks[i] || '(habis)').slice(0, 120))}`);
if (dump) {
  fs.writeFileSync(path.join(ROOT, 'tmp_chrome_' + mode + '_' + nama + '.html'), acuan);
  fs.writeFileSync(path.join(ROOT, 'tmp_chrome_' + mode + '_' + nama + '.live.html'), kosongkanMain(bodyOf(live)));
  console.log('dump: tmp_chrome_' + mode + '_' + nama + '.html / .live.html');
}
