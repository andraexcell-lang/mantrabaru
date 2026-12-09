import fs from 'node:fs';
const cookies = JSON.parse(fs.readFileSync('.data/live-cookies.json', 'utf8'));
const H = { cookie: cookies.map((c) => `${c.name}=${c.value}`).join('; '), 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36 Edg/158.0.0.0' };
const KUNCI = 'a1524350-8ba9-4702-be44-fa6c95231b74';
const urls = [
  `https://mantrariset.com/api/mantra-word/${KUNCI}/unduh`,
];
for (const u of urls) {
  try {
    const r = await fetch(u, { headers: H, redirect: 'follow' });
    console.log(u, '→', r.status, r.headers.get('content-type'), r.headers.get('content-disposition'));
    if (r.ok) {
      const b = Buffer.from(await r.arrayBuffer());
      fs.writeFileSync('docs/live-capture/live-word-09dbb143.docx', b);
      console.log('  tersimpan', b.length, 'bita');
    } else {
      console.log('  teks:', (await r.text()).slice(0, 300));
    }
  } catch (e) { console.log('GAGAL', u, e.message); }
}
