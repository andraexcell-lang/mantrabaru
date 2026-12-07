/* Helper tampilan Pedoman Kampus — salinan setia dari bundel live
 * (modul helper 3339). Modul ini murni (tanpa Node API) agar aman
 * diimpor komponen klien. */

export const CATATAN_RINGKASAN =
  'Ringkasan disusun dari pedoman resmi; cocokkan selalu dengan pedoman terbaru dari kampus/prodimu.';
export const TEKS_RINCI = 'Pedoman tidak merinci isi bagian ini.';

export const LABEL_JENIS = {
  skripsi: 'Skripsi / Tugas Akhir',
  tesis: 'Tesis',
  disertasi: 'Disertasi',
  proposal: 'Proposal',
};

const RX_PROPOSAL = /proposal|usulan|pra-?penelitian/i;

/** Tentukan jenis karya (skripsi/tesis/disertasi/proposal) dari pedoman + variannya. */
export function jenisOf(pedoman, varian) {
  if (RX_PROPOSAL.test(pedoman.jenisNaskah) || RX_PROPOSAL.test(varian.nama)) return 'proposal';
  if (pedoman.jenjang === 'S2') return 'tesis';
  if (pedoman.jenjang === 'S3') return 'disertasi';
  return 'skripsi';
}

/** Opsi daftar Jurusan (fakultas + prodi) yang unik, urut per grup. */
export function opsiJurusan(pedoman) {
  const dilihat = new Set();
  const hasil = [];
  const tambah = (x) => {
    if (!dilihat.has(x.nilai)) {
      dilihat.add(x.nilai);
      hasil.push(x);
    }
  };
  for (const p of pedoman) {
    const grup = p.fakultas ?? 'Seluruh kampus';
    if (p.fakultas) tambah({ nilai: `F:${p.fakultas}`, label: `${p.fakultas} (semua prodi)`, grup });
    for (const prodi of p.prodi ?? []) {
      tambah({ nilai: `P:${p.fakultas ?? ''}|${prodi}`, label: prodi, grup });
    }
  }
  return hasil.sort(
    (a, b) => a.grup.localeCompare(b.grup, 'id') || a.nilai.localeCompare(b.nilai, 'id'),
  );
}

/** Saring + urutkan pedoman sesuai pilihan Jurusan (nilai dari opsiJurusan). */
export function urutPedoman(pedoman, pilihan) {
  if (!pilihan) return pedoman;
  const prefix = pilihan.slice(0, 2);
  const sisa = pilihan.slice(2);
  let fakultas;
  let prodi;
  if (prefix === 'P:') {
    const bagian = sisa.split('|');
    fakultas = bagian[0] || null;
    prodi = bagian.slice(1).join('|');
  } else {
    fakultas = sisa;
    prodi = null;
  }
  return pedoman
    .map((p) => {
      let skor;
      if (prodi && p.prodi?.includes(prodi) && (p.fakultas ?? null) === fakultas) skor = 3;
      else if ((fakultas && p.fakultas === fakultas && !p.prodi) || (!prodi && fakultas && p.fakultas === fakultas)) skor = 2;
      else skor = Number(!p.fakultas && !p.prodi);
      return { p, skor };
    })
    .filter((x) => x.skor > 0)
    .sort((a, b) => b.skor - a.skor)
    .map((x) => x.p);
}

/** Baris ringkasan format penulisan (label/nilai) dari objek format pedoman. */
export function formatRows(format) {
  if (!format) return [];
  const baris = [];
  const margin = format.margin_cm;
  if (margin && [margin.atas, margin.bawah, margin.kiri, margin.kanan].some((x) => x != null)) {
    const cm = (x) => (x == null ? '–' : `${String(x).replace('.', ',')} cm`);
    baris.push({
      label: 'Margin',
      nilai: `atas ${cm(margin.atas)} · bawah ${cm(margin.bawah)} · kiri ${cm(margin.kiri)} · kanan ${cm(margin.kanan)}`,
    });
  }
  if (format.huruf) baris.push({ label: 'Huruf', nilai: format.huruf });
  const ukuran = [
    format.ukuran_isi_pt != null ? `isi ${format.ukuran_isi_pt} pt` : null,
    format.ukuran_judul_bab_pt != null ? `judul bab ${format.ukuran_judul_bab_pt} pt` : null,
  ].filter(Boolean);
  if (ukuran.length) baris.push({ label: 'Ukuran', nilai: ukuran.join(' · ') });
  if (format.spasi_isi != null) baris.push({ label: 'Spasi isi', nilai: String(format.spasi_isi).replace('.', ',') });
  if (format.spasi_lain) baris.push({ label: 'Spasi lain', nilai: format.spasi_lain });
  if (format.gaya_sitasi) baris.push({ label: 'Gaya sitasi', nilai: format.gaya_sitasi });
  if (format.nomor_halaman) baris.push({ label: 'Nomor halaman', nilai: format.nomor_halaman });
  if (format.batas_kata_abstrak != null) baris.push({ label: 'Batas abstrak', nilai: `${format.batas_kata_abstrak} kata` });
  if (format.kertas) baris.push({ label: 'Kertas', nilai: format.kertas });
  if (format.penomoran) baris.push({ label: 'Penomoran', nilai: format.penomoran });
  return baris;
}

/** Inisial kampus untuk fallback logo. */
export function inisial(kampus) {
  return (kampus.singkatan || kampus.nama).replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || '?';
}

/* ------------------------------------------------------------------ *
 * SALINAN SETIA modul live 3339 + 69227 (diverifikasi 8 Des 2026 dari
 * bundel JS langsung mantrariset.com). Dipakai komponen pedoman agar
 * keluaran HTML identik dengan live.
 * ------------------------------------------------------------------ */

export const CATATAN_KERANGKA =
  'Bukan pedoman resmi — disusun dari kerangka yang paling banyak dipakai mahasiswa kampus ini di Mantra (agregat, tanpa data pribadi). Cocokkan dengan pedoman dari prodimu.';
export const LABEL_JELAS_UMUM = 'Penjelasan umum — pedoman kampus ini tidak merinci bagian ini';
export const TAMBAHAN_MANTRA = 'Tambahan Mantra';
export const CATATAN_TAMBAHAN =
  'Tidak tercantum di pedoman kampus — ditambahkan Mantra karena penelitian kuantitatif umumnya memerlukannya. Hapus di editor bila prodimu tidak memintanya.';
export const AWALAN_BAKU = 'Pedoman tidak menetapkan sub-bab — disusun baku oleh Mantra sesuai metode';
export const AWALAN_BAB_BAKU = 'Bab ini tidak ditetapkan pedoman — disusun baku oleh Mantra sesuai metode';
export const NOTE_JUDUL = 'Terisi otomatis dari judulmu:';
export const PESAN_TANPA_BAB =
  'Belum ada pedoman berbab untuk pilihan ini. Pilih “Semua / umum” pada Jurusan untuk melihat pedoman yang berlaku umum.';

/** Opsi "Pendekatan penelitianmu" (live: Zr). */
export const PENDEKATAN = [
  { value: 'Kualitatif', label: 'Kualitatif' },
  { value: 'Kuantitatif', label: 'Kuantitatif' },
  { value: 'Kuantitatif (Data Sekunder)', label: 'Kuantitatif — Data Sekunder (BPS, deret waktu, arsip)' },
  { value: 'Studi Pustaka', label: 'Studi Pustaka (Library Research)' },
  { value: 'PTK', label: 'PTK (Penelitian Tindakan Kelas)' },
  { value: 'R&D', label: 'R&D' },
  { value: 'Mixed Method', label: 'Mixed Method' },
  { value: 'Hukum Normatif', label: 'Hukum Normatif' },
  { value: 'Hukum Empiris', label: 'Hukum Empiris' },
  { value: 'Eksperimen/Rekayasa', label: 'Eksperimen / Rekayasa (dataset, alat, laboratorium)' },
];
const NILAI_PENDEKATAN = new Set(PENDEKATAN.map((p) => p.value));

/** live: rE — jenis karya dari jenjang saja (tanpa varian). */
export function jenisJenjang(jenjang) {
  return jenjang === 'S2' ? 'tesis' : jenjang === 'S3' ? 'disertasi' : 'skripsi';
}

const RX_PENDEKATAN_NAMA = [
  [/mix(ed)?\s*method|campuran|gabungan/, 'Mixed Method'],
  [/\br\s*&\s*d\b|research and development|pengembangan/, 'R&D'],
  [/\bptk\b|tindakan kelas/, 'PTK'],
  [/normatif/, 'Hukum Normatif'],
  [/hukum empiris|yuridis empiris|empiris/, 'Hukum Empiris'],
  [/studi pustaka|kepustakaan|library|systematic review|kajian pustaka/, 'Studi Pustaka'],
  [/eksperimen|rekayasa|laboratorium|sains|perancangan|desain teknik/, 'Eksperimen/Rekayasa'],
];

/** live: oL — turunkan pendekatan dari NAMA varian; '' bila tidak bisa. */
export function pendekatanDariNama(nama) {
  const t = String(nama).toLowerCase().replace(/non\s*-?\s*eksperimen\w*/g, ' ');
  const kuant = /kuantitatif/.test(t);
  const kual = /kualitatif/.test(t);
  if (kuant && kual) return '';
  for (const [re, nilai] of RX_PENDEKATAN_NAMA) {
    if (re.test(t)) return nilai === 'Eksperimen/Rekayasa' && kual ? '' : nilai;
  }
  return kuant ? 'Kuantitatif' : kual ? 'Kualitatif' : '';
}

/** live: lx — pendekatan efektif (dari nama varian, jatuh ke pilihan, lalu Kuantitatif). */
export function pilihPendekatan(nama, dipilih) {
  return (
    pendekatanDariNama(nama) ||
    (typeof dipilih === 'string' && NILAI_PENDEKATAN.has(dipilih) ? dipilih : '') ||
    'Kuantitatif'
  );
}

/** live: OK — kunci peta baku. */
export function kunciPeta(id, vi, slug) {
  return `${id}|${vi}|${slug}`;
}

/** live: VP — slug pendekatan untuk kunci peta. */
export function slugPeta(jenis, pendekatan) {
  if (jenis === 'tuton') return 'tuton';
  const t = String(pendekatan).toLowerCase();
  if (t.includes('hukum')) {
    return jenis === 'artikel'
      ? t.includes('kuantitatif')
        ? 'artikel_sinta_kuant'
        : 'artikel_sinta_kualit'
      : t.includes('normatif')
        ? 'hukum_normatif'
        : 'hukum_empiris';
  }
  if (t.includes('eksperimen') || t.includes('rekayasa')) {
    return jenis === 'artikel' ? 'artikel_sinta_kuant' : 'eksakta';
  }
  if (jenis === 'artikel') return /kualitatif|pustaka|kepustakaan|library/.test(t) ? 'artikel_sinta_kualit' : 'artikel_sinta_kuant';
  if (t.includes('ptk') || t.includes('tindakan kelas')) return 'skripsi_ptk';
  if (/pustaka|kepustakaan|library|literatur/.test(t)) return 'skripsi_pustaka';
  if (t.includes('mixed') || t.includes('kombinasi')) return 'mixed';
  if (t.includes('kualitatif')) return 'skripsi_kualitatif';
  if (t.includes('r&d') || t.includes('rnd')) return 'rnd';
  return 'skripsi_kuantitatif';
}

const RX_LANDASAN =
  /^(?:[\d.]+\s*|[a-z][.)]\s*)?(?:landasan|kajian|tinjauan|deskripsi|dasar)\s+teor|^(?:[\d.]+\s*|[a-z][.)]\s*)?(?:kajian|tinjauan)\s+pustaka$/i;

/** live: CU — catatan "terisi otomatis dari judulmu" untuk bab landasan teori. */
export function catatanBaku(judul, metode) {
  if (!RX_LANDASAN.test(judul.trim())) return null;
  const n = String(metode).toLowerCase();
  if (n.includes('hukum'))
    return ['[Teori hukum yang dipilih dari isu judulmu]', '[Konsep & asas hukum terkait]', '[Peraturan yang terkait]'];
  if (n === 'ptk')
    return [
      '[Tindakan/model yang diterapkan] — pengertian, sintaks, kelebihan',
      '[Aspek yang ditingkatkan] — pengertian, indikator',
      '[Materi pelajaran]',
    ];
  if (n === 'r&d')
    return [
      '[Produk yang dikembangkan] — pengertian, karakteristik, komponen',
      '[Model/pendekatan pengembangan]',
      '[Materi/konten produk]',
      '[Kemampuan sasaran]',
    ];
  if (/kualitatif|pustaka/.test(n))
    return ['[Konsep/fokus utama 1] — pengertian, teori, aspek', '[Konsep/fokus utama 2, dst. sesuai judul]'];
  if (/sekunder/.test(n))
    return [
      '[Variabel Y] — pengertian, pengukuran, faktor yang memengaruhi',
      '[Variabel X1, X2, dst. sesuai judul] — idem',
    ];
  if (/eksperimen|rekayasa/.test(n))
    return ['[Konsep/variabel utama 1] — pengertian, teori pendukung', '[Konsep/variabel utama 2, dst. sesuai judul]'];
  return [
    '[Variabel Y] — pengertian, dimensi, indikator, faktor yang memengaruhi',
    '[Variabel X1, X2, dst. sesuai judul] — idem',
  ];
}

const RX_PUSTAKA_AKHIR = /pustaka|referensi|bibliograf|lampiran|riwayat\s+hidup|biodata|indeks|glosarium/i;
const RX_NOMOR_BAB = /^(?=.)(?:\d{1,2}|X{0,2}(?:IX|IV|V?I{0,3}))$/i;

/** live: M — normalisasi judul bab untuk pembanding. */
export function normJudulBab(judul) {
  return String(judul)
    .replace(/^bab\s*(?:[ivxlc]+|\d+)\b[\s.:)\-—–]*/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** live: S & A — uji bab "bagian akhir" & nomor bab valid. */
export function adalahBagianAkhir(bab) {
  return !bab.nomor && RX_PUSTAKA_AKHIR.test(bab.judul);
}
export function nomorBabValid(nomor) {
  return !!nomor && RX_NOMOR_BAB.test(String(nomor).trim());
}

/** live: j (grid kartu) — kelas grid bars per jumlah kartu. */
const GRID_XL = ['xl:grid-cols-1', 'xl:grid-cols-1', 'xl:grid-cols-2', 'xl:grid-cols-3', 'xl:grid-cols-4', 'xl:grid-cols-5'];
export function kelasGridKartu(jumlah) {
  const a = jumlah <= 5 ? jumlah : Math.min(5, Math.ceil(jumlah / 2));
  return ['grid items-stretch gap-3', jumlah >= 2 && 'sm:grid-cols-2', jumlah >= 3 && 'md:grid-cols-3', GRID_XL[Math.max(1, a)]]
    .filter(Boolean)
    .join(' ');
}

export const LABEL_JENIS_PENDEK = { skripsi: 'Skripsi', tesis: 'Tesis', disertasi: 'Disertasi' };

/** live: _ — ringkas daftar judul (maks 6, sisanya "dan N lainnya"). */
export function ringkasJudul(daftar, maks = 6) {
  return daftar.length > maks
    ? `${daftar.slice(0, maks).map((e) => e.judul).join(', ')}, dan ${daftar.length - maks} lainnya`
    : daftar.map((e) => e.judul).join(', ');
}
