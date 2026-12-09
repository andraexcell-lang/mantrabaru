import fs from 'fs';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const jam = (s) => /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(s);
const curiga = (s) => jam(s) || /datanya salah|ditulis ulang dari awal|kurang tepat\?/i.test(s);
const periksa = (nama, html) => {
  [...String(html || '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].forEach((m, i) => {
    const t = m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (t && curiga(t)) console.log(nama + ' p#' + i + ': ' + t.slice(0, 160));
  });
};
(p.depan.halaman || []).forEach((h) => periksa('DEPAN:' + h.judul, h.konten));
(p.bab || []).forEach((b) => {
  periksa('BAB' + b.nomor, b.konten || '');
  (b.sub || []).forEach((s) => periksa('  ' + s.judul, s.konten));
});
(p.lampiran?.sub || []).forEach((s) => periksa('LAMP:' + s.judul, s.konten));
(p.referensi || []).forEach((r, i) => { const t = r.teks || ''; if (curiga(t)) console.log('REF#' + i + ': ' + t.slice(0, 120)); });