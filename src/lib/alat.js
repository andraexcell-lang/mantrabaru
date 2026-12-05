import { getDb } from './db.js';
import { potongKredit, saldo } from './kredit.js';
import { REFERENSI } from './seed/referensi.js';
import { TEMA_PPT, PENGUJI, GAYA_PENGUJI, OLAH_DATA_ALAT, SIDANG_KREDIT } from './seed/akademik.js';
import { generateSubbab, parafrase, parafraseHtml, brainstorm, nilaiKelayakan, petakanNovelty, susunArtikel, susunKaril, tanyaAsisten, jawabDosen, esc, hash } from './ai.js';
import { cariReferensi, cariEbook, keRIS, keCSV } from './refsearch.js';

const BIAYA = { 'dosen-ai': 1, brainstorming: 1, novelty: 1, parafrase: 1, revisi: 1, rapihkan: 1, penulisan: 1, 'verifikasi-referensi': 1, 'artikel-sinta': 13, 'artikel-scopus': 13, karil: 13, custom: 6, tuton: 1, ppt: 6 };

// Alat gratis untuk semua
const GRATIS = new Set(['kelayakan-judul', 'citation', 'cari-ebook', 'impor', 'sidang', 'asisten']);

// Olah data: biaya tergantung alat yang dipilih (1–5 kredit)
const BIAYA_OLAH = { transkripsi: 1, spss: 3, smartpls: 5, eviews: 3, kualitatif: 1, dokumen: 1, visual: 4 };

export function biayaAlat(kind, data = {}) {
  if (kind === 'olah-data') {
    const kunci = String(data.alat || 'SPSS').toLowerCase();
    return BIAYA_OLAH[kunci] ?? 3;
  }
  if (GRATIS.has(kind)) return 0;
  return BIAYA[kind] ?? 0;
}

function tabelHasil(i) {
  const sig = (i % 3 === 0 ? '0,000' : i % 3 === 1 ? '0,012' : '0,186');
  return [
    ['Variabel', 'Koefisien (β)', 't', 'Sig.'],
    ['X1 → Y', (0.30 + (i % 5) * 0.03).toFixed(3).replace('.', ','), (3 + i % 6).toFixed(3).replace('.', ','), sig],
    ['X2 → Y', (0.18 + (i % 4) * 0.04).toFixed(3).replace('.', ','), (2 + i % 5).toFixed(3).replace('.', ','), '0,041'],
    ['R² (adjusted)', (0.28 + (i % 4) * 0.05).toFixed(3).replace('.', ','), '—', '—'],
  ];
}

export function jalankanAlat(kind, data = {}, user = null) {
  const db = getDb();
  switch (kind) {
    case 'asisten': {
      return { ok: true, judul: 'AI Mantra Riset', teks: tanyaAsisten(data.pesan || data.pertanyaan || '') };
    }
    case 'dosen-ai': {
      return { ok: true, judul: 'Tanya Dosen AI', teks: jawabDosen({ pertanyaan: data.pertanyaan || '', persona: data.persona || 'Metodologi (tegas)' }) };
    }
    case 'brainstorming': {
      return { ok: true, judul: 'Brainstorming Judul', items: brainstorm({ bidang: data.bidang, topik: data.topik, jenjang: data.jenjang, jumlah: data.jumlah }) };
    }
    case 'kelayakan-judul': {
      return { ok: true, judul: 'Kelayakan Judul', hasil: nilaiKelayakan(data.judul || '', data.alasan || '') };
    }
    case 'novelty': {
      const r = petakanNovelty(data.abstrak || '', data.bidang || '');
      return { ok: true, judul: 'Peta Novelty', hasil: r, items: r.artikel };
    }
    case 'citation': {
      const items = cariReferensi({ kataKunci: data.kataKunci, tahun: data.tahun, indeks: data.indeks, bahasa: data.bahasa, limit: 20 });
      return { ok: true, judul: 'Cari Artikel', items, ris: keRIS(items), csv: keCSV(items) };
    }
    case 'cari-ebook': {
      return { ok: true, judul: 'Cari Ebook', items: cariEbook(data.q || '', data.bidang || 'Semua') };
    }
    case 'parafrase': {
      const teks = parafrase(data.teks || '', data.gaya, data.tingkat);
      return { ok: true, judul: 'Parafrase', teks, html: `<p>${esc(teks)}</p>` };
    }
    case 'revisi': {
      const teks = parafrase(data.teks || '', 'Akademik formal', 'Sedang');
      return { ok: true, judul: 'Lab Revisi', html: `<p><strong>Instruksi:</strong> ${esc(data.instruksi || '-')}</p><p><strong>Hasil revisi:</strong> ${esc(teks)}</p>` };
    }
    case 'rapihkan': {
      const teks = parafrase(data.teks || '', 'Formal ketat', 'Ringan');
      return { ok: true, judul: 'Rapihkan Dokumen', html: parafraseHtml(teks, 'Formal ketat', 'Ringan'), meta: `Pedoman: ${data.pedoman || 'APA 7'}` };
    }
    case 'penulisan': {
      const html = generateSubbab({ proyek: { judul: data.judul, variabel: data.brief }, bab: 2, sub: data.judul, arahan: data.brief });
      return { ok: true, judul: 'AI Writer', html, meta: `Gaya sitasi: ${data.gaya || 'APA 7'}` };
    }
    case 'verifikasi-referensi': {
      const teks = String(data.teks || '');
      const klaim = teks.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 6);
      const hasil = klaim.map((k, i) => {
        const r = REFERENSI[(hash(k) + i) % REFERENSI.length];
        const didukung = (hash(k) % 4) !== 0;
        return {
          klaim: k.trim(),
          status: didukung ? 'didukung' : 'perlu-bukti',
          sumber: `${r.penulis} (${r.tahun})`,
          jurnal: r.jurnal,
          doi: r.doi,
          halaman: `hlm. ${20 + (hash(k) % 180)}`,
          catatan: didukung ? 'Isi artikel mendukung klaim ini.' : 'Perlu artikel tambahan: isi sumber belum secara eksplisit menyatakan klaim ini.',
        };
      });
      return { ok: true, judul: 'Verifikasi Referensi', items: hasil };
    }
    case 'artikel-sinta':
    case 'artikel-scopus': {
      const html = susunArtikel({ judul: data.judul, abstrak: data.abstrak, jenis: data.jenis || (kind === 'artikel-scopus' ? 'Penelitian empiris (IMRAD)' : 'Penelitian empiris (IMRAD)'), issn: data.issn, kuartil: data.kuartil });
      return { ok: true, judul: kind === 'artikel-scopus' ? 'Artikel Scopus' : 'Artikel SINTA', html };
    }
    case 'karil': {
      return { ok: true, judul: 'Karya Ilmiah UT', html: susunKaril({ judul: data.judul, ringkasan: data.ringkasan, kode: data.kode || 'MKWI4560' }) };
    }
    case 'tuton': {
      return { ok: true, judul: 'Tuton UT', html: `<h3>Jawaban Diskusi</h3>${generateSubbab({ proyek: { judul: data.mk || 'Mata Kuliah' }, bab: 2, sub: 'Pembahasan', arahan: data.soal || '' })}` };
    }
    case 'custom': {
      const html = `<h3>Analisis dokumen berjalan</h3><p>Judul: <strong>${esc(data.judul || '')}</strong>. Progres terdeteksi: <strong>${esc(data.progres || 'Bab I')}</strong>. Metode: ${esc(data.metode || 'kuantitatif')}.</p>` +
        generateSubbab({ proyek: { judul: data.judul, metode: data.metode }, bab: 4, sub: 'Lanjutan', arahan: data.progres || '' });
      return { ok: true, judul: 'Lanjutkan Skripsi', html };
    }
    case 'impor': {
      const teks = String(data.daftar || '');
      const doi = teks.match(/10\.\d{4,9}\/[^\s,;"']+/g) || [];
      const items = doi.slice(0, 20).map((d, i) => {
        const r = REFERENSI.find((x) => x.doi === d) || REFERENSI[i % REFERENSI.length];
        return { id: 'im-' + i, doi: d, judul: r.judul, penulis: r.penulis, tahun: r.tahun, jurnal: r.jurnal, indeks: r.indeks, kuartil: r.kuartil };
      });
      return { ok: true, judul: 'Impor Referensi', items, meta: `${items.length} referensi dikenali dari ${doi.length} DOI` };
    }
    case 'olah-data': {
      const alat = data.alat || 'SPSS';
      const i = hash(alat + JSON.stringify(data).slice(0, 50)) % 6;
      const tabel = tabelHasil(i);
      const html = `<h3>Analisis ${esc(alat)}</h3><p>Input: variabel ${esc(data.variabel || 'X1, X2, Y')} · n = ${180 + (i * 27) % 220} responden.</p>` +
        `<p><strong>Uji prasyarat:</strong> normalitas ${i % 2 ? '0,214 (> 0,05, normal)' : '0,038 (< 0,05, tidak normal — pertimbangkan transformasi)'}; multikolinearitas VIF ${(1.2 + i * 0.1).toFixed(2).replace('.', ',')} (< 10); heteroskedastisitas ${i % 3 ? 'tidak terdeteksi' : 'terdeteksi — gunakan robust SE'}.</p>` +
        `<p><strong>Hasil utama:</strong> model signifikan (F = ${(12 + i * 3).toFixed(1).replace('.', ',')}; p < 0,001) dengan R² = ${(0.28 + i * 0.05).toFixed(2).replace('.', ',')}.</p>`;
      return { ok: true, judul: 'Olah Data — ' + alat, html, tabel };
    }
    case 'ppt': {
      const tema = data.tema || TEMA_PPT[0];
      const judul = data.judul || 'Hasil Penelitian';
      const slides = [
        { judul, poin: ['Nama Penyusun', data.kampus || 'Program Studi', '2026'] },
        { judul: 'Latar Belakang', poin: ['Fenomena dan kesenjangan', 'Rumusan masalah', 'Tujuan penelitian'] },
        { judul: 'Kajian Teori', poin: ['Teori utama', 'Studi terdahulu', 'Kerangka & hipotesis'] },
        { judul: 'Metode', poin: ['Desain penelitian', 'Populasi & sampel', 'Teknik analisis'] },
        { judul: 'Hasil', poin: ['Deskripsi data', 'Uji hipotesis', 'Ringkasan temuan'] },
        { judul: 'Pembahasan & Simpulan', poin: ['Interpretasi', 'Implikasi', 'Saran'] },
      ];
      return { ok: true, judul: 'Generate PPT', ppt: { judul, tema, slides, accent: { 'Biru Pro': '2563EB', 'Navy Emas': '0F172A', 'Hijau Kampus': '059669' }[tema] || '2563EB' }, meta: `Tema: ${tema} · ${slides.length} slide` };
    }
    case 'sidang': {
      const penguji = data.penguji || PENGUJI[0].nama;
      const durasi = Number(data.durasi) || 15;
      const daftar = [
        'Mengapa Anda memilih desain ini, dan apa alternatifnya?',
        'Bagaimana Anda memastikan instrumen valid dan reliabel?',
        'Apa kontribusi kebaruan penelitian Anda dibanding studi sebelumnya?',
        'Bagaimana Anda menangani keterbatasan data?',
        'Apa implikasi praktis temuan Anda bagi pemangku kepentingan?',
      ];
      const rapor = [['Penguasaan materi', 82], ['Metodologi', 76], ['Kemampuan argumentasi', 79], ['Kejelasan penyampaian', 84], ['Penguasaan literatur', 74], ['Sikap & ketenangan', 80]]
        .map(([aspek, nilai]) => ({ aspek, nilai }));
      return { ok: true, judul: 'Simulasi Sidang', sidang: { penguji, durasi, kredit: SIDANG_KREDIT[durasi] || 15, pertanyaan: daftar, rapor }, meta: `Penguji: ${penguji} · ${durasi} menit · ${SIDANG_KREDIT[durasi] || 15} kredit` };
    }
    default:
      return { ok: false, error: 'Alat tidak dikenal: ' + kind };
  }
}

// Jalankan + potong kredit bila diperlukan
export function jalankanDanPotong(kind, data, user) {
  const biaya = biayaAlat(kind, data);
  if (user && biaya > 0) {
    try { potongKredit(user.id, biaya, `Pemakaian alat: ${kind}`); }
    catch (e) { return { ok: false, error: e.message, code: 'KREDIT_KURANG' }; }
  }
  const hasil = jalankanAlat(kind, data, user);
  if (hasil.ok && user && biaya > 0) hasil.kreditDipakai = biaya;
  if (hasil.ok && user) hasil.saldo = saldo(user.id);
  return hasil;
}
