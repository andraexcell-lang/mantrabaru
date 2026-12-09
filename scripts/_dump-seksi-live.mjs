import fs from 'fs';
const db = JSON.parse(fs.readFileSync('docs/live-capture/live-naskah-09dbb143-751e-4d62-a514-618c1f349816.json', 'utf8'));
const idx = Number(process.argv[2] || 37);
const s = db.seksi[idx];
console.log('JUDUL:', s.judul, '| level', s.level, '| html len', s.html.length);
const ps = [...s.html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim());
console.log('jumlah <p>:', ps.length);
ps.forEach((t, i) => console.log(i, JSON.stringify(t.slice(0, 130))));
