// Atur saldo kredit seorang pengguna di .data/db.json (untuk uji jalur berbayar).
// Pakai: node scripts/set-kredit.mjs <email> <saldo>
// PENTING: getDb() menyimpan db di memori → WAJIB restart server setelah mengubah berkas ini.
import fs from 'node:fs';

const [email, nilai] = process.argv.slice(2);
if (!email || nilai === undefined) {
  console.log('Pakai: node scripts/set-kredit.mjs <email> <saldo>');
  process.exit(1);
}
const berkas = '.data/db.json';
const db = JSON.parse(fs.readFileSync(berkas, 'utf8'));
const u = (db.users || []).find((x) => x.email === email);
if (!u) { console.log('Pengguna tidak ditemukan:', email); process.exit(1); }
db.kredit = db.kredit || {};
const sebelum = db.kredit[u.id]?.saldo ?? 0;
db.kredit[u.id] = { ...(db.kredit[u.id] || {}), saldo: Number(nilai), total: db.kredit[u.id]?.total ?? Math.max(Number(nilai), 160) };
fs.writeFileSync(berkas, JSON.stringify(db, null, 2));
console.log(`saldo ${email} (${u.id}): ${sebelum} -> ${nilai}`);
console.log('JANGAN LUPA restart server: matikan :3000 lalu "npm run start".');
