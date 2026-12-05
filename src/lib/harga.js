// Model harga kredit — direplikasi dari halaman "Perkiraan kredit" wizard mantrariset.com
// Inti: kredit dipotong SEKALI PER BAB. Sub-bab berikutnya di bab yang sama TIDAK menambah biaya.
// Sampul, halaman awal & daftar isi GRATIS.
export const TARIF = {
  bab_isi: 6,        // Bab I–IV: 6 kredit per bab
  bab_penutup: 2,    // Bab V Penutup: 2 kredit
  lampiran: 1,       // Lampiran: 1 kredit
  pedoman: 2,        // Pedoman kampus: +2 kredit sekali per proyek
  tulis_ulang_bab: 1, // Tulis ulang bab (riwayat lama)
  pertanyaan_sidang: 2, // Pertanyaan Sidang
  ppt: 8,            // Generate PPT
  gratis: 0,         // Sampul/halaman awal/daftar isi; Perkaya & Ringkas isi
};

export const METODE = [
  'Kualitatif',
  'Kuantitatif',
  'Kuantitatif — Data Sekunder (BPS, deret waktu, arsip)',
  'Studi Pustaka (Library Research)',
  'PTK (Penelitian Tindakan Kelas)',
  'R&D',
  'Mixed Method',
  'Hukum Normatif',
  'Hukum Empiris',
  'Eksperimen / Rekayasa (dataset, alat, laboratorium)',
];

export const GAYA_SITASI = [
  'APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago',
  'Chicago Fullnote (Footnote)', 'Turabian (Footnote)',
];

export const TAHAP = [
  { id: 'pra-proposal', nama: 'Pra-proposal (Bab I saja)', ket: 'Bab I Pendahuluan', bab: [1] },
  { id: 'proposal', nama: 'Proposal (Bab I–III)', ket: 'Bab I–III', bab: [1, 2, 3] },
  { id: 'penuh', nama: 'Skripsi Penuh (Bab I–V)', ket: 'Bab I–V', bab: [1, 2, 3, 4, 5] },
];

export const TAHUN_MIN = ['Semua', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010', '2009', '2008', '2007', '2006'];

export function biayaBab(nomor) {
  return Number(nomor) >= 5 ? TARIF.bab_penutup : TARIF.bab_isi;
}

// Baris rincian estimasi kredit seperti di halaman wizard live.
export function rincianKredit({ tahap = 'penuh', withLampiran = true, withPedoman = false } = {}) {
  const babIsi = [1, 2, 3, 4];
  const baris = [];
  let total = 0;
  const jumlahBabIsi = tahap === 'pra-proposal' ? 1 : tahap === 'proposal' ? 3 : 4;
  if (jumlahBabIsi > 0) {
    const label = jumlahBabIsi === 1 ? 'Bab I Pendahuluan' : `Bab I–${['I', 'II', 'III', 'IV'][jumlahBabIsi - 1]} · ${jumlahBabIsi} × ${TARIF.bab_isi}`;
    const nilai = jumlahBabIsi === 1 ? TARIF.bab_isi : jumlahBabIsi * TARIF.bab_isi;
    baris.push({ label, nilai, teks: `${label} = ${nilai}` });
    total += nilai;
  }
  if (tahap === 'penuh') {
    baris.push({ label: `Bab V Penutup · ${TARIF.bab_penutup}`, nilai: TARIF.bab_penutup });
    total += TARIF.bab_penutup;
  }
  if (withLampiran && tahap !== 'pra-proposal') {
    baris.push({ label: `Lampiran · ${TARIF.lampiran}`, nilai: TARIF.lampiran });
    total += TARIF.lampiran;
  }
  if (withPedoman) {
    baris.push({ label: `Pedoman kampus (sekali per proyek) · ${TARIF.pedoman}`, nilai: TARIF.pedoman });
    total += TARIF.pedoman;
  }
  return { baris, total };
}

export function perkiraanKredit(tahap = 'penuh', opsi = {}) {
  return rincianKredit({ tahap, ...opsi }).total;
}
