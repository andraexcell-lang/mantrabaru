// Bersihkan sandi admin yang masuk ke kunci AI (artefak autofill Edge) + pastikan tidak ada jejak sandi di db.
import fs from 'node:fs';

const path = '.data/db.json';
const db = JSON.parse(fs.readFileSync(path, 'utf8'));
let ubah = 0;

for (const k of db.aiKunci || []) {
  const key = String(k.apiKey || '');
  // sandi admin & varian yang muncul dari autofill
  if (/^321palem/i.test(key) || /palembang/i.test(key) || (key && !/^(thk_|sk-|gsk_|xai-|AIza|Bearer)/i.test(key) && key.length < 24)) {
    k.apiKey = '';
    k.aktif = false;
    k.statusTerakhir = 'kunci dikosongkan — artefak autofill sandi dihapus; isi kunci asli lalu aktifkan.';
    ubah += 1;
    console.log('dibersihkan:', k.nama);
  }
}

if (ubah) fs.writeFileSync(path, JSON.stringify(db, null, 2));

const teks = fs.readFileSync(path, 'utf8');
console.log('\nentri diubah:', ubah);
console.log('aiKunci sekarang:');
for (const k of db.aiKunci || []) console.log(`  - ${k.nama} | ${k.baseUrl} | aktif:${k.aktif} | prioritas:${k.prioritas} | kunci:${(k.apiKey || '').slice(0, 10) || '(kosong)'}`);
console.log('model utama:', db.ai.model, '| kunci utama ada:', !!db.ai.apiKey);
console.log('\nada sandi admin di db?', /321palem/i.test(teks));