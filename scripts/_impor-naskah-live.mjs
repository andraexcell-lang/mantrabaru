// Impor naskah LIVE (mantrariset.com) ke basis data replika.
// Sumber : docs/live-capture/live-naskah-<id>.json   (hasil scripts/_live-naskah-belah2.mjs)
// Sasaran: proyek replika dengan judul sama (default 6f36b7fe-…), milik member u-dedi.
//
// Jalankan: node scripts/_impor-naskah-live.mjs [idProyekReplika]
import fs from 'node:fs';
import { bersihNaskahHtml, teksDari, hitungKata } from '../src/lib/naskah.js';

const ID_LIVE = '09dbb143-751e-4d62-a514-618c1f349816';
const PROYEK = process.argv[2] || '6f36b7fe-3156-45da-8907-df845d161421';
const SRC = `docs/live-capture/live-naskah-${ID_LIVE}.json`;
const DBT = '.data/db.json';

const J = JSON.parse(fs.readFileSync(SRC, 'utf8'));

const ambilHeading = (html) => {
  const m = String(html).match(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/);
  return m ? { level: Number(m[1]), teks: teksDari(m[2]) } : null;
};
const buangHeading = (html) => String(html).replace(/<h([23])[^>]*>[\s\S]*?<\/h\1>/, '').trim();

const HALAMAN_DEPAN = {
  'kata pengantar': { kunci: 'kata-pengantar', judul: 'Kata Pengantar' },
  'lembar persetujuan': { kunci: 'lembar-persetujuan', judul: 'Lembar Persetujuan' },
  'lembar pengesahan': { kunci: 'lembar-pengesahan', judul: 'Lembar Pengesahan' },
  'lembar pernyataan keaslian': { kunci: 'lembar-pernyataan', judul: 'Lembar Pernyataan Keaslian' },
  abstrak: { kunci: 'abstrak', judul: 'Abstrak' },
  abstract: { kunci: 'abstract', judul: 'Abstract' },
};
const ROMAWI = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8 };

const depan = [];
const babList = [];
const lampiranSub = [];
let referensi = [];
let mode = '';
let babKini = null;

for (const s of J.seksi) {
  const h = ambilHeading(s.html);
  const judul = (h?.teks || s.judul || '').trim();
  const kunciKecil = judul.toLowerCase();

  if (HALAMAN_DEPAN[kunciKecil]) {
    const d = HALAMAN_DEPAN[kunciKecil];
    depan.push({ id: 'd-' + d.kunci, kunci: d.kunci, judul: d.judul, konten: bersihNaskahHtml(buangHeading(s.html)) });
    mode = 'depan';
    continue;
  }
  const mBab = judul.match(/^bab\s+([ivx]+)\b[\s.:-]*(.*)$/i);
  if (mBab) {
    babKini = { id: 'b-' + mBab[1].toLowerCase(), nomor: ROMAWI[mBab[1].toUpperCase()] || babList.length + 1, judul: (mBab[2] || '').trim(), sub: [] };
    babList.push(babKini);
    mode = 'bab';
    continue;
  }
  if (/^daftar pustaka$/i.test(judul)) { mode = 'pustaka'; continue; }
  if (/^lampiran$/i.test(judul)) { mode = 'lampiran'; continue; }
  if (h?.level === 3 && /^selamat!/i.test(judul)) continue; // blok perayaan UI

  const isi = bersihNaskahHtml(buangHeading(s.html));
  if (mode === 'bab' && babKini && h?.level === 3) {
    babKini.sub.push({ id: `s-${babKini.nomor}-${babKini.sub.length + 1}`, judul, konten: isi, status: 'draf', sumber: 'ai', kredit: 0, dibuat: new Date().toISOString() });
  } else if (mode === 'lampiran' && h?.level === 3) {
    lampiranSub.push({ id: 'l-' + lampiranSub.length + 1, judul, konten: isi });
  } else if (mode === 'pustaka') {
    // daftar referensi <li> (diabaikan bila sudah terisi)
  }
}

// --- referensi: parse <ol><li> dari seksi DAFTAR PUSTAKA ---
const seksiDP = J.seksi.find((s) => /^daftar pustaka$/i.test((ambilHeading(s.html)?.teks || s.judul || '').trim()));
if (seksiDP) {
  const lis = [...seksiDP.html.matchAll(/<li[\s\S]*?<\/li>/g)].map((m) => m[0]);
  referensi = lis.map((li, i) => {
    const bersih = li.replace(/<!--[\s\S]*?-->/g, '');
    const penulis = teksDari((bersih.match(/<span class="font-semibold">([\s\S]*?)<\/span>/) || [])[1] || '');
    const sumber = teksDari((bersih.match(/<span class="italic">([\s\S]*?)<\/span>/) || [])[1] || '');
    const doi = (bersih.match(/href="([^"]+)"/) || [])[1] || '';
    const polos = teksDari(bersih);
    const tahun = (polos.match(/\((\d{4})[a-z]?\)/) || [])[1] || '';
    let judul = polos;
    const iTutup = polos.indexOf('). ');
    if (iTutup >= 0) judul = polos.slice(iTutup + 3);
    if (sumber && judul.includes(sumber)) judul = judul.slice(0, judul.indexOf(sumber));
    judul = judul.replace(/\.\s*$/, '').trim();
    return { n: i + 1, penulis, tahun, judul, sumber, doi, teks: polos.replace(/\s*DOI\s*$/, '').trim() };
  });
}

// --- tulis ke db ---
const db = JSON.parse(fs.readFileSync(DBT, 'utf8'));
const p = db.proyek.find((x) => x.id === PROYEK);
if (!p) { console.error('Proyek sasaran tidak ditemukan:', PROYEK); process.exit(1); }

p.judul = 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan';
p.jenis = 'Skripsi';
p.jenjang = 'S1';
p.metode = 'Kuantitatif';
p.variabel = p.judul;
p.nama = 'Mahasiswa Uji Pipeline';
p.nim = '000000000';
p.jurusan = 'Manajemen';
p.fak = 'Ekonomi dan Bisnis';
p.kampus = 'Universitas Uji Pipeline';
p.kota = 'Medan';
p.tahun = '2026/2027';
p.gayaSitasi = 'APA 7th';
p.tahap = 'penuh';
p.setelan = { penomoran: 'angka', barisStudi: 10, logoKampus: false, sitasi: 'APA 7', font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', kertas: 'A4' };

p.depan = {
  judulHalaman: 'Skripsi',
  tandaTanganKota: 'Medan',
  halaman: depan,
};
p.bab = babList.map((b) => ({ id: b.id, nomor: b.nomor, judul: b.judul, kredit: 0, sub: b.sub }));
p.referensi = referensi;
p.lampiran = { judul: 'Lampiran', sub: lampiranSub };

const semuaSub = p.bab.flatMap((b) => b.sub);
p.progres = semuaSub.length ? Math.round((semuaSub.filter((s) => s.status !== 'kosong').length / semuaSub.length) * 100) : 0;
p.diperbarui = new Date().toISOString();

fs.writeFileSync(DBT, JSON.stringify(db, null, 2));

// --- laporan ---
console.log(`IMPOR → proyek ${p.id}`);
console.log(`  judul      : ${p.judul}`);
console.log(`  identitas  : ${p.nama} · NIM ${p.nim} · ${p.jurusan} · ${p.fak} · ${p.kampus} · ${p.tahun}`);
console.log(`  halaman depan: ${depan.length} → ${depan.map((d) => d.judul).join(', ')}`);
p.bab.forEach((b) => {
  const kata = b.sub.reduce((n, s) => n + hitungKata(s.konten), 0);
  console.log(`  Bab ${b.nomor} ${b.judul} — ${b.sub.length} sub-bab, ${kata} kata`);
  b.sub.forEach((s) => console.log(`      · ${s.judul.padEnd(40)} ${String(hitungKata(s.konten)).padStart(5)} kata, ${(s.konten.match(/<table/g) || []).length} tabel`));
});
console.log(`  Lampiran   : ${lampiranSub.length} → ${lampiranSub.map((l) => l.judul).join(', ')}`);
console.log(`  Referensi  : ${referensi.length}`);
console.log(`  Progres    : ${p.progres}%`);
const total = depan.reduce((n, d) => n + hitungKata(d.konten), 0) + semuaSub.reduce((n, s) => n + hitungKata(s.konten), 0) + lampiranSub.reduce((n, s) => n + hitungKata(s.konten), 0);
console.log(`  TOTAL KATA : ${total}`);
