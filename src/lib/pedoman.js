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
