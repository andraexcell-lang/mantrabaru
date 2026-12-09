import fs from 'node:fs';
const F = 'docs/live-capture/live-word-09dbb143-751e-4d62-a514-618c1f349816.html';
const s = fs.readFileSync(F, 'utf8');

// 1) cari JWT mentah (eyJ...)
const jwt = s.match(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g) || [];
console.log('JWT ditemukan:', jwt.length);
for (const t of jwt) {
  console.log('\n--- JWT (panjang ' + t.length + ') ---');
  try {
    const [h, p] = t.split('.');
    console.log('header:', Buffer.from(h, 'base64url').toString('utf8'));
    console.log('payload:', Buffer.from(p, 'base64url').toString('utf8'));
  } catch (e) { console.log('gagal decode:', e.message); }
  console.log('token:', t.slice(0, 60) + '...' + t.slice(-20));
}

// 2) cari chunk "54:"
const idx54 = [];
let i = -1;
while ((i = s.indexOf('54:', i + 1)) !== -1) idx54.push(i);
console.log('\nposisi "54:" ->', idx54.slice(0, 10));
for (const j of idx54.slice(0, 3)) console.log('   ...' + s.slice(j, j + 300).replace(/\s+/g, ' ') + '...');

// 3) waktu exp
const m = s.match(/exp=(\d{9,12})/);
if (m) {
  const ts = Number(m[1]);
  console.log('\nexp sig =', ts, '=>', new Date(ts * 1000).toISOString());
  console.log('sekarang        =>', new Date().toISOString());
  console.log('sisa (jam)      =>', ((ts * 1000 - Date.now()) / 3600000).toFixed(2));
}
