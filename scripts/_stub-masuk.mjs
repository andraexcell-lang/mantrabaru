// Sementara: tambah kunci STUB lokal ke jalur fallback agar uji streaming (tugas non-subbab) bisa jalan nyata.
import fs from 'node:fs';
const path = '.data/db.json';
const db = JSON.parse(fs.readFileSync(path, 'utf8'));
db.aiKunci = (db.aiKunci || []).filter((k) => k.id !== 'ak-uji-stub');
db.aiKunci.unshift({
  id: 'ak-uji-stub', nama: '(UJI SEMENTARA) Stub lokal 8787', penyedia: 'kustom', baseUrl: 'http://127.0.0.1:8787/v1',
  model: 'stub-akademik', apiKey: '', aktif: true, prioritas: 1, dibuat: new Date().toISOString(), dibuatOleh: 'uji',
});
fs.writeFileSync(path, JSON.stringify(db, null, 2));
console.log('ditambahkan. jalur:', db.aiKunci.filter((k) => k.aktif).map((k) => `${k.prioritas}:${k.nama}`).join(' | '));