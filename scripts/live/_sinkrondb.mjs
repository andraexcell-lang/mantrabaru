import fs from 'node:fs';

const p = 'src/lib/db.js';
let s = fs.readFileSync(p, 'utf8');
const lama = `      { id: 'ak1', userId, nama: 'Word Add-in \u2014 Laptop Dedi', kunci: 'mtr_qTD9NUFC7x2mK8pR4vN1sL6yB3wQ0aZ', dibuat: '2026-10-19T02:40:00.000Z', terakhir: '2026-12-01T13:22:00.000Z' },
      { id: 'ak2', userId, nama: 'Word Add-in \u2014 PC Kampus', kunci: 'mtr_lSb10QzfA9nD3hJ7tU2cE5rG8kM4pX', dibuat: '2026-10-24T06:02:00.000Z', terakhir: '2026-11-18T08:15:00.000Z' },
      { id: 'ak3', userId, nama: 'Plugin Uji Coba', kunci: 'mtr_4z4uK8-N1pQ6yT0vB5mC9dF3hJ7kL2s', dibuat: '2026-11-02T11:31:00.000Z', terakhir: null },`;
const baru = `      { id: 'ak1', userId, nama: 'Plugin Word', kunci: 'mtr_qTD9NUFC7x2mK8pR4vN1sL6yB3wQ0aZ', dibuat: '2026-10-05T02:40:00.000Z', terakhir: '2026-11-09T13:22:00.000Z' },
      { id: 'ak2', userId, nama: 'Plugin Word', kunci: 'mtr_lSb10QzfA9nD3hJ7tU2cE5rG8kM4pX', dibuat: '2026-10-05T06:02:00.000Z', terakhir: '2026-10-05T08:15:00.000Z' },
      { id: 'ak3', userId, nama: 'Plugin Word', kunci: 'mtr_4z4uK8-N1pQ6yT0vB5mC9dF3hJ7kL2s', dibuat: '2026-10-05T11:31:00.000Z', terakhir: '2026-10-12T09:20:00.000Z' },`;
if (!s.includes(lama)) {
  console.log('GAGAL: blok seed apiKeys tidak ditemukan apa adanya');
  process.exit(1);
}
s = s.replace(lama, baru);
fs.writeFileSync(p, s);
console.log('OK db.js seed apiKeys -> Plugin Word + tanggal live');

// .data/db.json (data runtime) - samakan apiKeys + pushSetting.proyek
const f = '.data/db.json';
if (fs.existsSync(f)) {
  const db = JSON.parse(fs.readFileSync(f, 'utf8'));
  const peta = {
    ak1: { nama: 'Plugin Word', dibuat: '2026-10-05T02:40:00.000Z', terakhir: '2026-11-09T13:22:00.000Z' },
    ak2: { nama: 'Plugin Word', dibuat: '2026-10-05T06:02:00.000Z', terakhir: '2026-10-05T08:15:00.000Z' },
    ak3: { nama: 'Plugin Word', dibuat: '2026-10-05T11:31:00.000Z', terakhir: '2026-10-12T09:20:00.000Z' },
  };
  let n = 0;
  for (const k of db.apiKeys || []) {
    if (peta[k.id]) {
      Object.assign(k, peta[k.id]);
      n++;
    }
  }
  for (const [u, st] of Object.entries(db.pushSetting || {})) {
    if (st && typeof st === 'object' && st.proyek !== true) {
      st.proyek = true;
      console.log('pushSetting', u, 'proyek -> true');
    }
  }
  fs.writeFileSync(f, JSON.stringify(db, null, 2));
  console.log('OK db.json: apiKeys disamakan', n, 'item');
} else {
  console.log('.data/db.json belum ada - akan dibuat dari seed saat server start');
}