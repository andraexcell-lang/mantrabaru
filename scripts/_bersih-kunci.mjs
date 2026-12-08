import fs from 'node:fs';
const p = '.data/db.json';
const db = JSON.parse(fs.readFileSync(p, 'utf8'));
db.aiKunci = (db.aiKunci || []).map((k) => {
  if (/Cadangan Lokal/i.test(k.nama || '')) {
    return { ...k, apiKey: '', aktif: false, nama: 'Cadangan Lokal (contoh, nonaktif)', statusTerakhir: 'contoh — pasang server lokal lalu aktifkan' };
  }
  return k;
});
fs.writeFileSync(p, JSON.stringify(db, null, 2));
console.log('aiKunci sekarang:');
for (const k of db.aiKunci) console.log('  -', k.nama, '| aktif:', k.aktif, '| kunci:', k.apiKey ? k.apiKey.slice(0, 6) + '…' : '(kosong)');
console.log('model utama:', db.ai.model);
console.log('ada sandi admin di kunci?', JSON.stringify(db.aiKunci).includes('321palem'));