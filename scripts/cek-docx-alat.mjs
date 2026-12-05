// Uji ekspor DOCX hasil alat + endpoint alat tambahan.
const BASE = process.env.BASE || 'http://localhost:3000';
const body = new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis' }).toString();
const l = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body, redirect: 'manual' });
const cookie = (l.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; ');

const alat = await fetch(BASE + '/api/alat', {
  method: 'POST', headers: { 'content-type': 'application/json', cookie },
  body: JSON.stringify({ kind: 'penulisan', data: { topik: 'Pengaruh literasi digital terhadap kinerja guru', bagian: 'Bab II Kajian Teori', jumlah: '600' } }),
});
const hasil = await alat.json();
console.log('alat ok:', hasil.ok, '| html:', (hasil.html || '').length, 'karakter | kredit:', hasil.kreditDipakai);

const docx = await fetch(BASE + '/api/alat/docx', {
  method: 'POST', headers: { 'content-type': 'application/json', cookie },
  body: JSON.stringify({ judul: hasil.judul || 'Hasil Alat', html: hasil.html || hasil.teks || '' }),
});
const buf = Buffer.from(await docx.arrayBuffer());
console.log('docx HTTP', docx.status, '| tipe', docx.headers.get('content-type'), '| bita', buf.length);
console.log('mulai dengan PK:', buf.slice(0, 2).toString() === 'PK');
const JSZip = (await import('jszip')).default;
const z = await JSZip.loadAsync(buf);
const t = await z.file('word/document.xml').async('string');
console.log('entri:', Object.keys(z.files).length, '| paragraf:', (t.match(/<w:p[ >]/g) || []).length, '| ada isi:', t.length > 1500);
console.log('cuplikan:', t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 220));