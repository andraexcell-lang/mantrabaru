// Ambil halaman Mode Word live + uji iframe ONLYOFFICE standalone.
import fs from 'node:fs';

const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const cookie = cookies.map((c) => `${c.name}=${c.value}`).join('; ');
console.log('cookies:', cookies.length, cookies.map((c) => c.name).join(','));

const url = `https://mantrariset.com/dashboard/member/studio/${ID}/word`;
let html = '';
try {
  const res = await fetch(url, { headers: { cookie, 'user-agent': 'Mozilla/5.0' }, redirect: 'manual' });
  html = await res.text();
  console.log('LIVE word:', res.status, html.length, 'b');
  fs.writeFileSync('docs/live-capture/live-word-fresh.html', html);
} catch (e) {
  console.log('LIVE word ERR', e.message);
}

// iframe ONLYOFFICE standalone
const docs = 'https://docs.mantrariset.com/10.0.0-dcf94e073f7515f37582453c6b9d7fc6/web-apps/apps/documenteditor/main/index.html?_dc=10.0.0-169&lang=id&customer=ONLYOFFICE&type=desktop&frameEditorId=mw-editor&isForm=false&compact=true&tabBackground=toolbar-ls&parentOrigin=https://mantrariset.com&uitheme=theme-classic-light&fileType=docx';
try {
  const r2 = await fetch(docs, { headers: { 'user-agent': 'Mozilla/5.0', cookie }, redirect: 'manual' });
  const t = await r2.text();
  console.log('DOCS iframe:', r2.status, t.length, 'b', 'loc=', r2.headers.get('location') || '-');
  fs.writeFileSync('docs/live-capture/_docs-iframe.html', t);
  console.log('HEAD:', t.slice(0, 400).replace(/\s+/g, ' '));
} catch (e) {
  console.log('DOCS ERR', e.message);
}

// cari src iframe di html
const m = html.match(/<iframe[^>]+src="([^"]+)"[^>]*>/);
if (m) console.log('IFRAME SRC:', m[1].slice(0, 200));
