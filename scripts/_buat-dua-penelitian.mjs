// ============================================================================
// Membuat 2 penelitian di Studio replika:
//   1) KUANTITATIF — pengaruh (survei, hipotesis, statistik)
//   2) KUALITATIF  — studi kasus (wawancara, analisis tematik)
// Bab 1-3 diisi dengan MESIN AI SUNGGUHAN replika (promptSubbab + fallback kunci),
// struktur & penyimpanan sama seperti generateBabAction di aplikasi.
// Pakai: node scripts/_buat-dua-penelitian.mjs [kuant|kual|all]
// ============================================================================
import fs from 'node:fs';
import crypto from 'node:crypto';
import { tulisSubbabAi } from '../src/lib/ai-naskah.js';
import { generateSubbab } from '../src/lib/ai.js';

const DB = '.data/db.json';
const LOG = 'scripts/_gen-dua-penelitian.log';
const uid = (p = '') => p + crypto.randomUUID();
const now = () => new Date().toISOString();
const tidur = (ms) => new Promise((r) => setTimeout(r, ms));

function log(s) {
  const baris = `[${new Date().toISOString().slice(11, 19)}] ${s}`;
  console.log(baris);
  fs.appendFileSync(LOG, baris + '\n');
}

// ---- Struktur bab -----------------------------------------------------------
const BAB_KUANT = [
  { nomor: 1, judul: 'Pendahuluan', subs: ['Latar Belakang', 'Identifikasi Masalah', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan Masalah', 'Sistematika Penulisan'] },
  { nomor: 2, judul: 'Tinjauan Pustaka', subs: ['Landasan Teori', 'Kajian Variabel', 'Penelitian Terdahulu', 'Kerangka Berpikir', 'Hipotesis Penelitian'] },
  { nomor: 3, judul: 'Metodologi Penelitian', subs: ['Jenis dan Pendekatan Penelitian', 'Populasi dan Sampel', 'Teknik Pengumpulan Data', 'Instrumen Penelitian', 'Teknik Analisis Data'] },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', subs: ['Deskripsi Data', 'Uji Prasyarat Analisis', 'Uji Hipotesis', 'Pembahasan'] },
  { nomor: 5, judul: 'Penutup', subs: ['Kesimpulan', 'Saran'] },
];
const BAB_KUAL = [
  { nomor: 1, judul: 'Pendahuluan', subs: ['Latar Belakang', 'Fokus Penelitian', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan Istilah', 'Sistematika Penulisan'] },
  { nomor: 2, judul: 'Tinjauan Pustaka', subs: ['Landasan Teori', 'Kajian Konsep', 'Penelitian Terdahulu', 'Kerangka Berpikir'] },
  { nomor: 3, judul: 'Metodologi Penelitian', subs: ['Jenis dan Pendekatan Penelitian', 'Lokasi dan Subjek Penelitian', 'Teknik Pengumpulan Data', 'Instrumen Penelitian', 'Teknik Analisis Data', 'Keabsahan Data'] },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', subs: ['Deskripsi Lokasi Penelitian', 'Temuan Penelitian', 'Pembahasan'] },
  { nomor: 5, judul: 'Penutup', subs: ['Kesimpulan', 'Saran'] },
];

const DUA = {
  kuant: {
    kunci: 'kuant',
    judul: 'Pengaruh Kepemimpinan Transformasional dan Disiplin Kerja terhadap Kinerja Pegawai PT Bank Sumut Cabang Medan',
    metode: 'Kuantitatif', jenis: 'Skripsi', jenjang: 'S1',
    jurusan: 'Manajemen', fak: 'Fakultas Ekonomi dan Bisnis', kampus: 'Universitas Sumatera Utara', kota: 'Medan',
    variabel: 'Kepemimpinan Transformasional (X1), Disiplin Kerja (X2), Kinerja Pegawai (Y)',
    bab: BAB_KUANT,
    arahan: 'Penelitian KUANTITATIF dengan pendekatan survei dan analisis regresi berganda. Tulis rinci, sertakan definisi operasional variabel, indikator, serta rencana uji validitas-reliabilitas dan uji asumsi klasik bila relevan.',
  },
  kual: {
    kunci: 'kual',
    judul: 'Strategi Guru dalam Membangun Karakter Siswa di Era Digital: Studi Kasus di SMP Negeri 5 Medan',
    metode: 'Kualitatif', jenis: 'Skripsi', jenjang: 'S1',
    jurusan: 'Pendidikan Guru Sekolah Menengah', fak: 'Fakultas Ilmu Pendidikan', kampus: 'Universitas Negeri Medan', kota: 'Medan',
    variabel: 'Strategi Guru (fokus), Pendidikan Karakter, Literasi Digital',
    bab: BAB_KUAL,
    arahan: 'Penelitian KUALITATIF dengan pendekatan studi kasus (case study). Gunakan wawancara mendalam, observasi partisipatif, dan dokumentasi; analisis data model Miles-Huberman (reduksi, penyajian, verifikasi) serta uji keabsahan (triangulasi, member check). Jangan memakai angka statistik atau uji hipotesis.',
  },
};

function buatProyek(def) {
  const p = {
    id: uid(''), userId: 'u-3a68c113',
    judul: def.judul, jenjang: def.jenjang, jenis: def.jenis, metode: def.metode,
    variabel: def.variabel, tahap: 'penuh', progres: 0, kreditTerpakai: 0,
    nama: 'Andra Excell', nim: '20210001', kampus: def.kampus, jurusan: def.jurusan,
    fak: def.fak, kota: def.kota, logo: '',
    gayaSitasi: 'APA 7th', tahun: '2020-2025', referensiDari: 'all', sumberReferensi: [],
    dataAwal: '', dibuat: now(), diperbarui: now(),
    setelan: { penomoran: '1.1 / 1.1.1', barisStudi: 10, logoKampus: false, sitasi: 'APA 7', font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', kertas: 'A4' },
    catatanMesin: def.arahan,
    bab: def.bab.map((b) => ({
      id: 'bab-' + b.nomor, nomor: b.nomor, judul: b.judul, kredit: b.nomor >= 5 ? 2 : 6,
      sub: b.subs.map((s, j) => ({
        id: uid('sb'), judul: `${b.nomor}.${j + 1} ${s}`, status: 'kosong', kredit: b.nomor >= 5 ? 2 : 6, konten: '', sumber: '',
      })),
    })),
  };
  return p;
}

function hitungProgres(p) {
  const total = p.bab.reduce((a, x) => a + x.sub.length, 0);
  const isi = p.bab.reduce((a, x) => a + x.sub.filter((y) => y.status !== 'kosong').length, 0);
  p.progres = total ? Math.round((isi / total) * 100) : 0;
  p.diperbarui = now();
}

const log2 = (s) => fs.appendFileSync(LOG, s + '\n');

async function isiProyek(db, p, def) {
  let no = 0, totalSub = 0, gagal = 0, template = 0;
  const jumlah = p.bab.filter((b) => b.nomor <= 3).reduce((a, b) => a + b.sub.length, 0);
  const t0 = Date.now();
  for (const b of p.bab.filter((x) => x.nomor <= 3)) {
    for (const s of b.sub) {
      totalSub += 1;
      if (s.konten && s.konten.length > 400) { log(`  lewati (sudah ada): ${s.judul}`); continue; }
      no += 1;
      const arahan = `${def.arahan} Tulis bagian "${s.judul}" secara mendalam: minimal 5 paragraf padat (±700-900 kata), bahasa akademik Indonesia baku, sertakan rujukan bergaya APA (nama, tahun) bila relevan, dan jangan mengarang angka statistik spesifik.`;
      let ok = false;
      for (let coba = 1; coba <= 3 && !ok; coba++) {
        const r = await tulisSubbabAi({ db, proyek: p, bab: b.nomor, sub: s.judul, arahan, pengguna: 'andraexcell@gmail.com', kredit: 0 });
        if (r.ok && r.konten) {
          s.konten = r.konten; s.status = 'draf'; s.sumber = 'ai'; s.dibuat = now();
          log(`  [${no}/${jumlah}] Bab ${b.nomor} — ${s.judul}: ${r.kata} kata, ${r.paragraf} par, model ${r.model} (${Math.round((r.ms || 0) / 1000)}s)`);
          ok = true;
        } else {
          log(`  [${no}/${jumlah}] Bab ${b.nomor} — ${s.judul}: GAGAL (${coba}) ${r.galat || r.error || ''}`);
          await tidur(4000 * coba);
        }
      }
      if (!ok) {
        s.konten = generateSubbab({ proyek: p, bab: b.nomor, sub: s.judul, arahan });
        s.status = 'draf'; s.sumber = 'template'; s.dibuat = now(); template += 1;
        log(`  -> pakai TEMPLATE untuk ${s.judul}`);
      }
      hitungProgres(p);
      fs.writeFileSync(DB, JSON.stringify(db, null, 2));
    }
  }
  const menit = ((Date.now() - t0) / 60000).toFixed(1);
  log(`SELESAI ${def.kunci}: ${p.id} | progres ${p.progres}% | sub diproses ${no}/${jumlah} | template ${template} | gagal ${gagal} | ${menit} menit`);
  return { id: p.id, progres: p.progres, no, jumlah, template };
}

async function main() {
  const pilih = (process.argv[2] || 'all').toLowerCase();
  const db = JSON.parse(fs.readFileSync(DB, 'utf8'));
  db.proyek = db.proyek || [];
  const daftar = pilih === 'all' ? ['kuant', 'kual'] : [pilih];
  const hasil = {};
  for (const k of daftar) {
    const def = DUA[k];
    if (!def) { log(`tidak dikenal: ${k}`); continue; }
    // pakai proyek yang sudah dibuat bila judul sama (resume)
    let p = db.proyek.find((x) => x.judul === def.judul);
    if (!p) {
      p = buatProyek(def);
      db.proyek.unshift(p);
      fs.writeFileSync(DB, JSON.stringify(db, null, 2));
      log(`DIBUAT ${k}: ${p.id} — ${p.judul}`);
    } else {
      log(`LANJUT ${k}: ${p.id} (progres ${p.progres}%)`);
    }
    hasil[k] = await isiProyek(db, p, def);
  }
  log('RINGKASAN: ' + JSON.stringify(hasil));
}

main().catch((e) => { log('FATAL: ' + (e?.stack || e)); process.exit(1); });