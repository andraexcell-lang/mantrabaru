// Harness verifikasi OK tanpa build/server.
// Render default export sebuah page.js dengan react-dom/server, lalu bandingkan
// urutan class + simpul teks subtree <main> dengan capture live.
// Pakai: node scripts/live/_render-uji.js <nama-capture> <path-page-relatif> [--dump]
const fs = require('fs');
const path = require('path');
const os = require('os');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..', '..');
const SRC = path.join(ROOT, 'src');
const DIR = path.join(ROOT, 'docs', 'live-capture');

// --- stub next/* ---
const stubDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mr-harness-'));
const mk = (f, code) => {
  const p = path.join(stubDir, f);
  fs.writeFileSync(p, code);
  return p;
};
const linkStub = mk('next-link.js', "module.exports={__esModule:true,default:function Link(p){return global.React.createElement('a',{href:p.href,className:p.className,children:p.children})}};");
const navStub = mk('next-navigation.js', "module.exports={useRouter:()=>({push(){},refresh(){},replace(){}}),usePathname:()=>'/',useSearchParams:()=>new URLSearchParams(),useParams:()=>({})};");
const imgStub = mk('next-image.js', "module.exports={__esModule:true,default:function Img(p){return global.React.createElement('img',p)} };");

const STUBS = { 'next/link': linkStub, 'next/navigation': navStub, 'next/image': imgStub, 'next/script': linkStub };

const EXT = ['', '.js', '.jsx', '.json', '/index.js', '/index.jsx'];
function resolveAlias(file) {
  for (const e of EXT) { const c = file + e; if (fs.existsSync(c)) return c; }
  return file;
}

require('sucrase/register');

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (STUBS[request]) return STUBS[request];
  if (request.startsWith('@/')) return resolveAlias(path.join(SRC, request.slice(2)));
  return origResolve.call(this, request, ...args);
};

const React = require('react');
global.React = React;
const { renderToStaticMarkup, renderToString } = require('react-dom/server');

// --- norm sama dgn cek-halaman.mjs ---
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const mainOf = (html) => {
  const m = html.replace(/<script[\s\S]*?<\/script>/gi, '').match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : '';
};

const name = (process.argv[2] || '').replace(/\.html$/, '');
const pageRel = process.argv[3];
const dump = process.argv.includes('--dump');
if (!name || !pageRel) { console.error('pakai: node scripts/live/_render-uji.js <capture> <path-page-relatif> [--dump]'); process.exit(1); }

const pagePath = path.resolve(ROOT, pageRel);
const mod = require(pagePath);
const el = React.createElement('main', null, React.createElement(mod.default || mod.Page || mod));
let html = '';
try { html = renderToStaticMarkup(el); } catch (e) { console.log('renderToStaticMarkup gagal:', e.message); }
let html2 = '';
try { html2 = renderToString(el); } catch (e) { /* */ }

const live = fs.readFileSync(path.join(DIR, name + '.html'), 'utf8');
const mq = norm(mainOf(live));
function cmp(label, h) {
  const rq = norm(mainOf(h));
  let dk = -1, dt = -1;
  const mk_ = Math.max(mq.kelas.length, rq.kelas.length);
  for (let i = 0; i < mk_; i++) if (mq.kelas[i] !== rq.kelas[i]) { dk = i; break; }
  const mt = Math.max(mq.teks.length, rq.teks.length);
  for (let i = 0; i < mt; i++) if (mq.teks[i] !== rq.teks[i]) { dt = i; break; }
  const ok = dk < 0 && dt < 0;
  console.log(`${label}: kelas ${rq.kelas.length}/${mq.kelas.length} teks ${rq.teks.length}/${mq.teks.length} -> ${ok ? 'IDENTIK' : 'BEDA'}`);
  if (!ok) {
    if (dk >= 0) console.log(`  kelas#${dk}\n    live   : ${JSON.stringify((mq.kelas[dk] || '').slice(0, 160))}\n    replika: ${JSON.stringify((rq.kelas[dk] || '').slice(0, 160))}`);
    if (dt >= 0) console.log(`  teks#${dt}\n    live   : ${JSON.stringify((mq.teks[dt] || '').slice(0, 160))}\n    replika: ${JSON.stringify((rq.teks[dt] || '').slice(0, 160))}`);
  }
  return { ok, rq };
}
console.log(`== ${name} <- ${pageRel}`);
const a = cmp('static ', html);
if (html2) cmp('tostring', html2);
if (dump) fs.writeFileSync(path.join(ROOT, 'tmp_' + name + '.render.html'), mainOf(html));
