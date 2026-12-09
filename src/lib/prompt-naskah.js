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

// ---------------------------------------------------------------------------
// HALAMAN DEPAN — struktur mengikuti naskah live 09dbb143 (6 halaman):
// Kata Pengantar, Lembar Persetujuan, Lembar Pengesahan, Lembar Pernyataan
// Keaslian, Abstrak, Abstract.
// ---------------------------------------------------------------------------
export const HALAMAN_DEPAN = [
  { id: 'd-kata-pengantar', judul: 'Kata Pengantar' },
  { id: 'd-lembar-persetujuan', judul: 'Lembar Persetujuan' },
  { id: 'd-lembar-pengesahan', judul: 'Lembar Pengesahan' },
  { id: 'd-lembar-pernyataan', judul: 'Lembar Pernyataan Keaslian' },
  { id: 'd-abstrak', judul: 'Abstrak' },
  { id: 'd-abstract', judul: 'Abstract' },
];

export function kunciHalamanDepan(bagian = '') {
  const s = String(bagian || '')
    .toLowerCase()
    .replace(/^d-/, '')
    .replace(/[^a-z]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (s.startsWith('kata')) return 'kata-pengantar';
  if (s.includes('persetujuan')) return 'persetujuan';
  if (s.includes('pengesahan')) return 'pengesahan';
  if (s.includes('pernyataan')) return 'pernyataan';
  if (s.startsWith('abstract')) return 'abstract';
  if (s.startsWith('abstrak')) return 'abstrak';
  return s;
}

const TUGAS_DEPAN = {
  'kata-pengantar': [
    'Susun 6–9 paragraf (500–700 kata) dengan urutan: (1) puji syukur dan alasan penulisan; (2) maksud penulisan serta penyebutan judul skripsi;',
    '(3) ucapan terima kasih kepada Rektor; (4) Dekan dan jajaran fakultas; (5) Ketua Program Studi; (6) Dosen Pembimbing I dan Dosen Pembimbing II;',
    '(7) seluruh dosen dan staf, pimpinan instansi lokus penelitian, orang tua, dan rekan sejawat; (8) penutup berisi harapan atas kritik dan saran, permohonan maaf, lalu paragraf "Penulis".',
    'Sebut jabatan tanpa mengarang nama orang (gunakan "Bapak/Ibu"). Jangan memakai <h3> atau daftar berbutir; semua bagian berupa paragraf <p>.',
  ],
  persetujuan: [
    'Tulis tiga paragraf: (1) "Skripsi dengan judul:"; (2) paragraf berisi judul skripsi di antara tanda kutip;',
    '(3) paragraf "yang disusun oleh {NAMA}, NIM {NIM}, Program Studi {PRODI}, telah diperiksa dan disetujui oleh dosen pembimbing untuk diujikan dalam sidang skripsi."',
    'Tutup dengan satu paragraf berisi tempat/tanggal serta ruang tanda tangan Pembimbing I, Pembimbing II, dan Ketua Program Studi tanpa mengarang nama.',
  ],
  pengesahan: [
    'Tulis tiga paragraf: (1) "Skripsi dengan judul:"; (2) paragraf berisi judul skripsi di antara tanda kutip;',
    '(3) paragraf "yang disusun oleh {NAMA}, NIM {NIM}, Program Studi {PRODI}, telah dipertahankan di depan dewan penguji dan disahkan sebagai salah satu syarat memperoleh gelar pada Program Studi {PRODI} {UNIVERSITAS}."',
    'Tutup dengan satu paragraf berisi tempat/tanggal dan susunan Dewan Penguji/Ketua Program Studi tanpa mengarang nama.',
  ],
  pernyataan: [
    'Tulis pernyataan keaslian dengan pola berikut: paragraf "Yang bertanda tangan di bawah ini:";',
    'tiga paragraf identitas berurutan "Nama : …", "NIM : …", "Program Studi : …";',
    'lalu satu paragraf panjang yang menyatakan bahwa skripsi berjudul "…" adalah benar-benar hasil karya sendiri dan bukan plagiat,',
    'bahwa penulis memakai alat bantu berbasis kecerdasan artifisial (Mantra Riset) untuk penelusuran literatur dan penyusunan draf,',
    'bahwa seluruh isi, data, dan rujukan telah diperiksa dan diverifikasi sendiri, penggunaan alat bantu dinyatakan terbuka sesuai ketentuan institusi,',
    'serta kesediaan menerima sanksi bila di kemudian hari terbukti sebaliknya.',
  ],
  abstrak: [
    'Tulis ABSTRAK 150–250 kata dalam 2–4 paragraf: (1) tujuan dan rumusan masalah; (2) metode — desain, populasi/sampel, teknik analisis;',
    '(3) temuan utama beserta angka statistik yang memang tersedia; (4) kesimpulan dan implikasi praktis/teoretis.',
    'Jangan mengarang angka, jumlah responden, atau hasil uji. Bila data hasil belum tersedia, tulis rancangan temuan secara hati-hati, bukan angka palsu.',
    'Jangan menuliskan baris "Kata kunci" — halaman itu ditangani terpisah oleh sistem.',
  ],
  abstract: [
    'Write the ABSTRACT in academic English, 150–250 words in 2–4 paragraphs: (1) aim and research questions; (2) method — design, population/sample, analysis technique;',
    '(3) main findings with the exact statistics that are available; (4) conclusion and implications.',
    'Translate the substance of the Indonesian abstract faithfully; do not invent numbers, respondents, or test results.',
    'Do not add a "Keywords" line — it is handled separately by the system.',
  ],
};

export function promptBagianDepan({ proyek = {}, bagian = '', referensi = [], data = {} } = {}) {
  const V = variabelProyek(proyek);
  const kunci = kunciHalamanDepan(bagian);
  const meta = HALAMAN_DEPAN.find((h) => kunciHalamanDepan(h.id) === kunci);
  const judul = meta?.judul || bagian || 'Halaman Depan';
  const identitas = [
    `- Judul: ${V.judul}`,
    `- Nama penulis: ${proyek.nama || '(nama mahasiswa)'}`,
    `- NIM: ${proyek.nim || '(NIM)'}`,
    `- Program studi: ${proyek.jurusan || '(program studi)'}`,
    `- Fakultas: ${proyek.fak || '(fakultas)'}`,
    `- Universitas: ${proyek.kampus || '(universitas)'}`,
    `- Jenis/Jenjang: ${V.jenis} ${V.jenjang}`,
    `- Tahun akademik: ${proyek.tahun || '(tahun)'}`,
    `- Lokus/objek: ${V.lokus || V.kampus || '(sebutkan secara umum)'}`,
    `- Gaya sitasi: ${V.sitasi}`,
  ].join('\n');
  const isi = (kunci === 'abstrak' || kunci === 'abstract') && data.isi
    ? `\nRINGKASAN ISI NASKAH (bahan abstrak/abstract):\n${String(data.isi).slice(0, 6000)}`
    : '';
  const panduan = TUGAS_DEPAN[kunci] || [
    `Tulis halaman depan "${judul}" secara formal, ringkas, dan sesuai tata naskah skripsi Indonesia.`,
  ];
  return [
    'DATA PENELITIAN & IDENTITAS',
    identitas,
    isi,
    '',
    `TUGAS: tulis halaman depan "${judul}".`,
    ...panduan,
    referensi.length ? `\nBila perlu menyebut sumber, gunakan hanya DAFTAR REFERENSI berikut:\n${daftarReferensiUntukPrompt(referensi, 6)}` : '',
    '\nKeluarkan hanya HTML <p>…</p>. Untuk baris identitas gunakan pola <p>Nama : …</p>.',
  ].filter(Boolean).join('\n');
}

// ---------------------------------------------------------------------------
// LAMPIRAN — 6.1 Kisi-Kisi Penelitian dan 6.2 Pernyataan Kuisioner.
// Berbeda dari sub-bab: keluarannya boleh memuat satu <table> bergaris.
// ---------------------------------------------------------------------------
export function kunciLampiran(bagian = '') {
  const s = String(bagian || '').toLowerCase().replace(/[^a-z]+/g, '-');
  if (s.includes('kisi')) return 'kisi-kisi';
  if (s.includes('kuesioner') || s.includes('kuisioner') || s.includes('angket')) return 'kuesioner';
  return 'lampiran';
}

const TUGAS_LAMPIRAN = {
  'kisi-kisi': [
    'Susun Lampiran 6.1 KISI-KISI PENELITIAN: satu paragraf pengantar yang menjelaskan pemetaan variabel ke indikator dan butir, lalu paragraf "Tabel Kisi-Kisi Penelitian", lalu satu <table>.',
    'Header tabel: <tr><th>No</th><th>Variabel</th><th>Definisi Operasional</th><th>Dimensi</th><th>Indikator</th><th>Butir Pernyataan</th><th>Skala Pengukuran</th><th>Sumber</th></tr>.',
    'Isi minimal 3 dimensi × 2 indikator untuk setiap variabel (X1, X2, … dan Y), setiap indikator satu baris dengan nomor butir berurutan.',
    'Definisi operasional harus berupa skor/ukuran yang dapat diukur; skala pengukuran memakai Likert 1–5; kolom Sumber menyebut teori yang dipakai.',
  ],
  kuesioner: [
    'Susun Lampiran 6.2 PERNYATAAN KUISIONER (instrumen penelitian): paragraf pengantar tujuan pengisian dan jaminan kerahasiaan;',
    'paragraf identitas responden (nama, jenis kelamin, usia, masa kerja, pendidikan); paragraf petunjuk pengisian skala Likert (SS=5, S=4, N=3, TS=2, STS=1);',
    'lalu satu <table> dengan header <tr><th>No</th><th>Pernyataan</th><th>SS</th><th>S</th><th>N</th><th>TS</th><th>STS</th></tr>.',
    'Tulis 6 butir pernyataan untuk setiap variabel (positif dan negatif), bahasa singkat dan tidak ambigu, tanpa mengarang hasil uji.',
    'Tutup dengan satu paragraf ucapan terima kasih dan permohonan kesediaan responden.',
  ],
  lampiran: [
    'Susun lampiran penelitian yang diminta: pengantar singkat, isi terstruktur, dan penutup. Bila berupa data, gunakan <table> dengan header yang jelas.',
  ],
};

export function promptLampiran({ proyek = {}, bagian = '', referensi = [], data = {} } = {}) {
  const V = variabelProyek(proyek);
  const kunci = kunciLampiran(bagian);
  const bebas = V.bebas.length ? V.bebas.map((v, i) => `${'X' + (i + 1)} = ${v}`).join('; ') : '(tidak terdeteksi)';
  return [
    'DATA PENELITIAN',
    `- Judul: ${V.judul}`,
    `- Metode: ${V.metode}`,
    `- Variabel bebas: ${bebas}`,
    `- Variabel terikat (Y): ${V.terikat || '(tidak terdeteksi)'}`,
    `- Lokus/objek: ${V.lokus || V.kampus || '(sebutkan secara umum)'}`,
    `- Kampus/Prodi: ${V.kampus || '-'} / ${V.jurusan || '-'}`,
    '',
    `TUGAS: tulis lampiran "${bagian || kunci}".`,
    ...(TUGAS_LAMPIRAN[kunci] || TUGAS_LAMPIRAN.lampiran),
    referensi.length ? `\nTeori yang boleh dirujuk:\n${daftarReferensiUntukPrompt(referensi, 6)}` : '',
    data.arahan ? `\nARAHAN TAMBAHAN DARI PENELITI (utamakan):\n${data.arahan}` : '',
    '\nKeluarkan hanya HTML: paragraf <p>…</p>, sub-judul <h3> bila perlu, dan tepat satu <table>…</table> untuk tabel.',
  ].filter(Boolean).join('\n');
}

// Rapikan keluaran model → HTML paragraf yang aman & konsisten dengan editor.
export function rapikanNaskahAi(teks = '') {
  let t = String(teks || '').trim();
  t = t.replace(/^```(?:html)?/i, '').replace(/```$/i, '').trim();
  t = t.replace(/<\/?(?:html|body|head|script|style)[^>]*>/gi, '');
  // Tag yang diizinkan editor: paragraf, tebal/miring/garis bawah, tanda baca ilmiah,
  // sub-judul <h3>/<h4>, daftar, dan tabel (dipakai lampiran kisi-kisi/kuesioner).
  t = t.replace(/<(?!\/?(?:p|h3|h4|em|strong|b|i|u|br|sup|sub|table|thead|tbody|tfoot|tr|th|td|caption|ul|ol|li|blockquote)\b)[^>]*>/gi, '');
  // Buang atribut berbahaya (event handler & style sebaris) dari tag yang diizinkan.
  t = t.replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  t = t.replace(/\sstyle\s*=\s*("[^"]*"|'[^']*')/gi, '');

  const adaParagraf = /<p[\s>]/i.test(t);
  if (!adaParagraf && !/<table[\s>]/i.test(t)) {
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