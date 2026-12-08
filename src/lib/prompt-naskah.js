// ============================================================================
// PROMPT NASKAH — menyusun perintah (system + user) untuk tiap sub-bab skripsi.
// Referensi yang boleh dikutip HANYA yang diberikan (hasil RAG / rekaman proyek),
// supaya model tidak mengarang sitasi. Keluaran wajib HTML <p>…</p>.
// ============================================================================
import { analisisJudul } from './judul.js';

const LOKUS = /\b(dinas|kantor|badan|sekretariat|lembaga|instansi|universitas|sekolah|madrasah|puskesmas|bank|perusahaan|organisasi|kecamatan|kabupaten|kota)\b.*$/i;

export function variabelProyek(proyek = {}) {
  const A = analisisJudul(proyek.judul || 'Proyek');
  const bebas = (A.bebas || []).slice();
  let terikat = A.terikat || '';
  let lokasi = '';
  const m = terikat.match(LOKUS);
  if (m && m.index > 0) {
    lokasi = terikat.slice(m.index).trim();
    terikat = terikat.slice(0, m.index).trim();
  }
  return {
    judul: proyek.judul || '',
    bebas,
    terikat,
    mediasi: A.mediasi || '',
    lokasi: lokasi || proyek.kota || proyek.kampus || '',
    metode: proyek.metode || 'Kuantitatif',
    jenis: proyek.jenis || 'Skripsi',
    jenjang: proyek.jenjang || 'S1',
    kampus: proyek.kampus || '',
    jurusan: proyek.jurusan || '',
    fak: proyek.fak || '',
    sitasi: proyek.gayaSitasi || 'APA 7th',
    tahun: proyek.tahun || 'Semua',
  };
}

export function sitasi(ref) {
  const penulis = String(ref.penulis || '').split(',')[0].trim();
  return `${penulis} (${ref.tahun || 'n.d.'})`;
}

export function daftarReferensiUntukPrompt(referensi = [], maks = 12) {
  const dipakai = referensi.slice(0, maks);
  if (!dipakai.length) {
    return 'TIDAK ADA DAFTAR REFERENSI. Jangan menulis sitasi apa pun (tanpa "(Nama, tahun)") — tulis narasi tanpa kutipan.';
  }
  return dipakai
    .map((r, i) => `${i + 1}. ${r.penulis} (${r.tahun}). ${r.judul}. ${r.jurnal || ''}${r.doi ? `. doi:${r.doi}` : ''}`)
    .join('\n');
}

export function sistemNaskah() {
  return [
    'Anda adalah penulis naskah akademik Indonesia yang teliti dan berpengalaman membimbing skripsi.',
    'Aturan wajib:',
    '1. Bahasa Indonesia baku, formal, akademik; kalimat efektif; tanpa gaya percakapan dan tanpa emoji.',
    '2. Keluaran HANYA HTML paragraf: setiap paragraf dibungkus <p>...</p>. Boleh <em> dan <strong> seperlunya. Tanpa judul, tanpa daftar berbutir kecuali diminta, tanpa blok kode.',
    '3. Sitasi dalam teks hanya boleh memakai referensi dari DAFTAR REFERENSI yang diberikan (format APA). Dilarang mengarang nama, tahun, jurnal, atau DOI.',
    '4. Jangan mengarang angka statistik, nama responden, atau hasil uji yang tidak diberikan pengguna. Bila data belum ada, tulis rencana analisisnya, bukan hasil palsu.',
    '5. Hindari frasa klise berulang ("di era globalisasi", "seiring dengan perkembangan zaman").',
    '6. Jangan menambahkan komentar, pembuka, atau penutup di luar isi sub-bab.',
  ].join('\n');
}

export function promptSubbab({ proyek = {}, bab = 1, sub = '', arahan = '', referensi = [], minParagraf = 4 }) {
  const V = variabelProyek(proyek);
  const x = V.bebas.length ? V.bebas.map((v, i) => `${'X' + (i + 1)} = ${v}`).join('; ') : '(tidak terdeteksi)';
  const z = V.mediasi ? `\n- Variabel mediasi (Z): ${V.mediasi}` : '';
  const tujuan = {
    1: 'Bab I Pendahuluan — membangun masalah penelitian, kesenjangan (gap), dan alasan urgensi.',
    2: 'Bab II Tinjauan Pustaka — teori, kajian variabel, penelitian terdahulu, kerangka berpikir, hipotesis.',
    3: 'Bab III Metodologi — desain, populasi/sampel, instrumen, teknik pengumpulan dan analisis data.',
    4: 'Bab IV Hasil Penelitian dan Pembahasan — sajikan sesuai data yang ada; bila data belum diberikan, tulis kerangka pelaporan yang jujur (bukan angka palsu).',
    5: 'Bab V Penutup — kesimpulan yang menjawab rumusan masalah dan saran yang operasional.',
  }[Number(bab)] || 'Bagian naskah skripsi.';

  const isi = [
    'DATA PROYEK',
    `- Judul: ${V.judul}`,
    `- Jenis/Jenjang: ${V.jenis} ${V.jenjang}`,
    `- Metode: ${V.metode}`,
    `- Variabel bebas: ${x}${z}`,
    `- Variabel terikat (Y): ${V.terikat || '(tidak terdeteksi)'}`,
    `- Lokus/objek: ${V.lokus || V.kampus || '(sebutkan secara umum)'}`,
    `- Kampus/Prodi: ${V.kampus || '-'} / ${V.jurusan || '-'}`,
    `- Gaya sitasi: ${V.sitasi}`,
    `- Fokus bab: ${tujuan}`,
    '',
    `TUGAS: tulis sub-bab "${sub}" pada Bab ${bab}.`,
    `Panjang minimal ${minParagraf} paragraf (tiap paragraf 90–160 kata), kecuali sub-bab yang memang berupa daftar ringkas.`,
    'Wajib: hubungan antarkalimat logis, rujukan ke variabel di atas, dan (bila ada referensi) sitasi APA dalam teks.',
    '',
    'DAFTAR REFERENSI YANG BOLEH DIKUTIP:',
    daftarReferensiUntukPrompt(referensi),
    arahan ? `\nARAHAN TAMBAHAN DARI PENELITI (utamakan):\n${arahan}` : '',
    '\nKeluarkan hanya HTML <p>…</p>.',
  ];
  return isi.filter(Boolean).join('\n');
}

// Rapikan keluaran model → HTML paragraf yang aman & konsisten dengan editor.
export function rapikanNaskahAi(teks = '') {
  let t = String(teks || '').trim();
  t = t.replace(/^```(?:html)?/i, '').replace(/```$/i, '').trim();
  t = t.replace(/<\/?(?:html|body|head|script|style)[^>]*>/gi, '');
  // Tag yang diizinkan editor: paragraf, tebal/miring/garis bawah, tanda baca ilmiah,
  // dan sub-judul <h3>/<h4> (dipakai tugas "bab utuh" & "kerangka").
  t = t.replace(/<(?!\/?(?:p|h3|h4|em|strong|b|i|u|br|sup|sub)\b)[^>]*>/gi, '');

  const adaParagraf = /<p[\s>]/i.test(t);
  if (!adaParagraf) {
    t = t
      .split(/\n{2,}/)
      .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
      .filter(Boolean)
      .map((p) => (p.length > 400 && !p.includes('<br') ? `<p>${p}</p>` : `<p>${p}</p>`))
      .join('\n');
    // bila model memakai baris tunggal berisi beberapa paragraf
    if (!/<p[\s>]/i.test(t)) t = `<p>${t}</p>`;
  }
  return t.replace(/\n{3,}/g, '\n\n').trim();
}

export function hitungKata(html = '') {
  return String(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\s+/).filter(Boolean).length;
}

export function hitungParagraf(html = '') {
  return (String(html).match(/<p[\s>]/gi) || []).length;
}