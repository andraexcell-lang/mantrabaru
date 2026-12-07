// Cek posisi <title> untuk beberapa route: di <head> atau di dalam <body>?
const BASE = 'http://localhost:3000';
const rute = process.argv.slice(2);
if (!rute.length) rute.push('/', '/blog', '/harga', '/tentang', '/lupa-password');

for (const r of rute) {
  try {
    const res = await fetch(BASE + r, { redirect: 'manual' });
    const html = await res.text();
    const iHead = html.startsWith('<!DOCTYPE html>') ? html.indexOf('<head>') : -1;
    const iHeadEnd = html.indexOf('</head>');
    const iTitle = html.indexOf('<title');
    const iBody = html.indexOf('<body');
    let status = 'TIDAK ADA <title>';
    if (iTitle >= 0) {
      status = iTitle < iBody ? 'HEAD ✅' : 'BODY ❌';
    }
    const potonganAwalBody = html.slice(iBody, iBody + 120);
    const postpone = /<div hidden=""><!--\$?\?-->/.test(html) || html.includes('template id="B:');
    console.log(`${r.padEnd(22)} status=${res.status} title=${status} posisi=${iTitle} body=${iBody} postpone=${postpone ? 'ADA ❌' : 'tidak ✅'}`);
    if (postpone) console.log('    awal body:', potonganAwalBody.replace(/\s+/g, ' '));
  } catch (e) {
    console.log(`${r} GAGAL: ${e.message}`);
  }
}
