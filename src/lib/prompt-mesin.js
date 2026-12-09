// ============================================================================
// PROMPT MESIN — daftar perintah (prompt) PER JENIS TUGAS.
// Bukan satu prompt untuk semua fitur: setiap tugas punya (a) peran/system prompt
// sendiri, (b) blok konteks proyek yang sama, (c) instruksi tugas khusus.
// Dipakai oleh: /api/ai/generate (streaming, ?tugas=), tulisTugasAi (non-streaming),
// dan halaman admin /dashboard/admin/prompt (pratinjau struktur prompt).
// Referensi yang boleh dikutip hanya berasal dari RAG proyek (anti-halusinasi).
// ============================================================================
import { variabelProyek, daftarReferensiUntukPrompt, promptSubbab, promptBagianDepan, promptLampiran } from './prompt-naskah.js';

// ---------- aturan bahasa & keluaran (dipakai bersama) ----------------------
function aturanDasar() {
  return [
    'Bahasa Indonesia baku, formal, akademik; kalimat efektif; tanpa gaya percakapan dan tanpa emoji.',
    'Sitasi dalam teks hanya boleh memakai referensi dari DAFTAR REFERENSI yang diberikan (format APA). Dilarang mengarang nama, tahun, jurnal, atau DOI.',
    'Jangan mengarang angka statistik, nama responden, atau hasil uji yang tidak diberikan pengguna.',
    'Hindari frasa klise ("di era globalisasi", "seiring dengan perkembangan zaman").',
    'Jangan menambahkan komentar, pembuka, atau penutup di luar isi yang diminta.',
  ];
}

const PERAN = {
  naskah: 'penulis naskah akademik Indonesia yang teliti dan berpengalaman membimbing skripsi',
  editor: 'editor bahasa akademik Indonesia yang menjaga makna dan ketepatan istilah',
  metodolog: 'dosen metodologi penelitian kuantitatif dan kualitatif di perguruan tinggi Indonesia',
  pustaka: 'pustakawan akademik yang paham gaya sitasi APA 7th edisi',
  asisten: 'asisten akademik yang membantu mahasiswa menyusun skripsi secara jujur dan metodis',
};

function sistem(peran = 'naskah', keluaran = 'Keluaran HANYA HTML paragraf: setiap paragraf dibungkus <p>...</p>. Boleh <em>, <strong>, dan <h3> untuk sub-judul seperlunya.') {
  return [`Anda adalah ${PERAN[peran] || PERAN.naskah}.`, ...aturanDasar(), keluaran].join('\n');
}

// ---------- konteks proyek yang selalu disertakan --------------------------
function konteksProyek(proyek = {}, referensi = []) {
  const V = variabelProyek(proyek);
  const x = V.bebas.length ? V.bebas.map((v, i) => `${'X' + (i + 1)} = ${v}`).join('; ') : '(tidak terdeteksi)';
  return [
    'DATA PROYEK',
    `- Judul: ${V.judul}`,
    `- Jenis/Jenjang: ${V.jenis} ${V.jenjang}`,
    `- Metode: ${V.metode}`,
    `- Variabel bebas: ${x}`,
    V.mediasi ? `- Variabel mediasi (Z): ${V.mediasi}` : '',
    `- Variabel terikat (Y): ${V.terikat || '(tidak terdeteksi)'}`,
    `- Lokus/objek: ${V.lokasi || V.kampus || '(sebutkan secara umum)'}`,
    `- Kampus/Prodi: ${V.kampus || '-'} / ${V.jurusan || '-'}`,
    `- Gaya sitasi: ${V.sitasi}`,
    '',
    'DAFTAR REFERENSI YANG BOLEH DIKUTIP:',
    daftarReferensiUntukPrompt(referensi),
  ].filter(Boolean).join('\n');
}

const TUJUAN_BAB = {
  1: 'Bab I Pendahuluan — masalah penelitian, kesenjangan (gap), urgensi.',
  2: 'Bab II Tinjauan Pustaka — teori, kajian variabel, penelitian terdahulu, kerangka berpikir, hipotesis.',
  3: 'Bab III Metodologi — desain, populasi/sampel, instrumen, pengumpulan & analisis data.',
  4: 'Bab IV Hasil dan Pembahasan — sajikan sesuai data yang ada; bila data belum ada, tulis kerangka pelaporan yang jujur.',
  5: 'Bab V Penutup — kesimpulan yang menjawab rumusan masalah dan saran operasional.',
};

// ---------- daftar tugas (13 prompt berbeda) -------------------------------
export const TUGAS = [
  { id: 'subbab', nama: 'Naskah sub-bab', ikon: 'file-text', kredit: 'bab', butuhData: false, keluaran: 'HTML <p>…</p>', deskripsi: 'Menulis satu sub-bab skripsi lengkap dengan sitasi APA dari daftar referensi.' },
  { id: 'bab', nama: 'Naskah satu bab utuh', ikon: 'book-open', kredit: 'bab', butuhData: false, keluaran: 'HTML <h3> + <p>', deskripsi: 'Menulis seluruh sub-bab dalam satu bab sekaligus, dengan sub-judul <h3>.' },
  { id: 'kerangka', nama: 'Kerangka/outline naskah', ikon: 'list-tree', kredit: 'gratis', butuhData: false, keluaran: 'HTML <h3> + <p>', deskripsi: 'Menyusun kerangka Bab I–V beserta usulan sub-babnya.' },
  { id: 'abstrak', nama: 'Abstrak + kata kunci', ikon: 'newspaper', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Merangkum isi naskah menjadi abstrak 150–250 kata dan 3–5 kata kunci.' },
  { id: 'rumusan', nama: 'Rumusan masalah, tujuan, manfaat', ikon: 'circle-check', kredit: 'gratis', butuhData: false, keluaran: 'HTML <p>', deskripsi: 'Menyusun identifikasi/rumusan masalah, tujuan, manfaat, dan batasan penelitian.' },
  { id: 'hipotesis', nama: 'Hipotesis penelitian', ikon: 'flask-conical', kredit: 'gratis', butuhData: false, keluaran: 'HTML <p>', deskripsi: 'Menyusun H1…Hn sesuai variabel bebas–terikat beserta dasar teori singkat.' },
  { id: 'tinjauan', nama: 'Matriks penelitian terdahulu', ikon: 'clipboard-list', kredit: 'gratis', butuhData: false, keluaran: 'HTML <p>', deskripsi: 'Merangkum 6–8 penelitian terdahulu + perbedaannya dengan penelitian ini.' },
  { id: 'analisis', nama: 'Rancangan analisis data', ikon: 'chart-column', kredit: 'gratis', butuhData: false, keluaran: 'HTML <p>', deskripsi: 'Uji instrumen, asumsi klasik, hipotesis statistik, dan teknik analisis sesuai metode.' },
  { id: 'kata-kunci', nama: 'Judul alternatif & kata kunci', ikon: 'pin', kredit: 'gratis', butuhData: false, keluaran: 'HTML <p>', deskripsi: 'Mengusulkan 5 judul alternatif, 5 kata kunci, dan kata kunci pencarian jurnal.' },
  { id: 'parafrase', nama: 'Parafrase/penyuntingan gaya', ikon: 'wand-sparkles', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Memperbaiki gaya akademik teks yang ditempel peneliti tanpa mengubah makna/sitasi.' },
  { id: 'ringkas', nama: 'Ringkasan teks', ikon: 'align-left', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Meringkas teks menjadi 3–5 kalimat kunci atau poin utama.' },
  { id: 'penjelasan', nama: 'Penjelasan sub-bab', ikon: 'graduation-cap', kredit: 'gratis', butuhData: true, keluaran: 'HTML <h3> + <p>', deskripsi: 'Menjelaskan bagian-bagian sub-bab ini dan fungsinya dengan bahasa sederhana.' },
  { id: 'pustaka', nama: 'Daftar pustaka (APA 7th)', ikon: 'book-marked', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Menyusun daftar pustaka APA dari referensi nyata yang tersimpan di proyek.' },
  { id: 'halaman-depan', nama: 'Halaman depan (kata pengantar, lembar, abstrak)', ikon: 'file-text', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Menulis kata pengantar, lembar persetujuan/pengesahan/pernyataan keaslian, abstrak, atau abstract sesuai tata naskah live.' },
  { id: 'lampiran', nama: 'Lampiran (kisi-kisi & kuesioner)', ikon: 'clipboard-list', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p> + <table>', deskripsi: 'Menyusun kisi-kisi penelitian dan pernyataan kuesioner dalam satu tabel bergaris siap ekspor DOCX.' },
  { id: 'asisten', nama: 'Asisten akademik (tanya-jawab)', ikon: 'message-circle', kredit: 'gratis', butuhData: true, keluaran: 'HTML <p>', deskripsi: 'Menjawab pertanyaan metodologi/penulisan dengan konteks proyek dan referensi.' },
];

export function metaTugas(id = 'subbab') {
  return TUGAS.find((t) => t.id === id) || TUGAS[0];
}

export function daftarTugasPrompt() {
  return TUGAS.map((t) => ({ id: t.id, nama: t.nama, ikon: t.ikon, kredit: t.kredit, butuhData: t.butuhData, keluaran: t.keluaran, deskripsi: t.deskripsi }));
}

function potong(teks = '', maks = 6000) {
  const t = String(teks || '').trim();
  return t.length > maks ? `${t.slice(0, maks)}…(dipotong)` : t;
}

// ---------- penyusun prompt per tugas -------------------------------------
export function susunPromptTugas({ tugas = 'subbab', proyek = {}, bab = 1, sub = '', arahan = '', referensi = [], data = {}, minParagraf = 4 } = {}) {
  const m = metaTugas(tugas);

  if (tugas === 'subbab') {
    return { tugas: m.id, nama: m.nama, sistem: sistem('naskah'), prompt: promptSubbab({ proyek, bab, sub, arahan, referensi, minParagraf }) };
  }

  if (tugas === 'halaman-depan') {
    return {
      tugas: m.id,
      nama: m.nama,
      sistem: sistem('editor'),
      prompt: promptBagianDepan({ proyek, bagian: data.bagian || sub || 'kata-pengantar', referensi, data: { ...data, arahan } }),
    };
  }

  if (tugas === 'lampiran') {
    return {
      tugas: m.id,
      nama: m.nama,
      sistem: sistem('metodolog', 'Keluaran HANYA HTML: paragraf <p>…</p>, sub-judul <h3> bila perlu, dan tepat satu <table>…</table> untuk tabel. Tanpa penjelasan di luar isi.'),
      prompt: promptLampiran({ proyek, bagian: data.bagian || sub || 'kisi-kisi', referensi, data: { ...data, arahan } }),
    };
  }

  const konteks = konteksProyek(proyek, referensi);
  const fokus = TUJUAN_BAB[Number(bab)] || 'Bagian naskah skripsi.';
  const bagian = [];
  let peran = 'naskah';

  switch (tugas) {
    case 'bab':
      bagian.push(
        `TUGAS: tulis UTUH Bab ${bab} (${fokus}).`,
        `Cakup sub-bab berikut secara berurutan: ${(data.subbab || []).join(', ') || '(susun sendiri sub-bab yang lazim)'}.`,
        'Awali setiap sub-bab dengan <h3>Judul Sub-bab</h3>, lalu 2–4 paragraf <p> (90–160 kata per paragraf).',
      );
      break;
    case 'kerangka':
      bagian.push(
        'TUGAS: susun KERANGKA naskah penelitian ini (Bab I–V beserta sub-babnya).',
        'Format: <h3>Bab I Pendahuluan</h3> diikuti <p> daftar sub-bab yang diusulkan, dan seterusnya sampai Bab V.',
        'Tambahkan satu paragraf penutup <p> berisi urutan logis pengerjaannya.',
      );
      break;
    case 'abstrak':
      peran = 'editor';
      bagian.push(
        'TUGAS: tulis ABSTRAK 150–250 kata (tujuan, metode, sampel, teknik analisis, temuan, kesimpulan) berdasarkan ISI NASKAH berikut.',
        'Bila bagian hasil belum ada, tulis rancangan temuan yang mungkin, bukan angka palsu.',
        'Akhiri dengan paragraf: <p><strong>Kata kunci:</strong> k1; k2; k3; k4; k5</p>.',
        data.isi ? `\nISI NASKAH (kutipan ringkas):\n${potong(data.isi, 5000)}` : '\n(Isi naskah belum tersedia — susun abstrak dari data proyek saja.)',
      );
      break;
    case 'rumusan':
      bagian.push(
        'TUGAS: susun (1) identifikasi masalah, (2) rumusan masalah bernomor, (3) tujuan penelitian, (4) manfaat teoretis & praktis, (5) batasan penelitian.',
        'Gunakan <h3> untuk tiap bagian dan <p> untuk isinya. Rumusan masalah harus selaras dengan variabel di DATA PROYEK.',
      );
      break;
    case 'hipotesis':
      peran = 'metodolog';
      bagian.push(
        'TUGAS: susun hipotesis penelitian sesuai variabel (H1…Hn), termasuk hipotesis simultan dan parsial.',
        'Sertakan satu paragraf dasar teori singkat untuk setiap hipotesis, dengan sitasi dari daftar referensi bila tersedia.',
      );
      break;
    case 'tinjauan':
      bagian.push(
        'TUGAS: tulis MATRIKS PENELITIAN TERDAHULU 6–8 baris dengan pola: "Penulis (tahun) meneliti <variabel> pada <objek>; metode <…>; hasil <…>; perbedaan dengan penelitian ini: <…>."',
        'Gunakan satu <p> per penelitian, lalu satu paragraf sintesis kesenjangan penelitian (gap).',
      );
      break;
    case 'analisis':
      peran = 'metodolog';
      bagian.push(
        'TUGAS: susun RANCANGAN ANALISIS DATA sesuai metode di DATA PROYEK: uji instrumen (validitas, reliabilitas), asumsi klasik, uji hipotesis (t, F, koefisien determinasi), dan alat bantu statistik.',
        'Sertakan bentuk persamaan regresi dengan notasi <em>Y</em>, <em>X1</em>, <em>X2</em> … tanpa mengarang hasil.',
      );
      break;
    case 'kata-kunci':
      bagian.push(
        'TUGAS: usulkan (1) 5 judul alternatif, (2) 5 kata kunci bahasa Indonesia + padanan Inggris, (3) 5 kata kunci pencarian jurnal (untuk Crossref/OpenAlex/DOAJ/SINTA).',
        'Sajikan dengan <h3> per bagian.',
      );
      break;
    case 'parafrase':
      peran = 'editor';
      bagian.push(
        'TUGAS: parafrase/perbaiki gaya akademik TEKS berikut. Pertahankan makna, istilah teknis, dan sitasi yang ada; perbaiki kalimat tidak efektif.',
        data.teks ? `\nTEKS PENELITI:\n${potong(data.teks)}` : '\n(Tidak ada teks yang ditempel — minta peneliti menempelkan teks.)',
      );
      break;
    case 'ringkas':
      peran = 'editor';
      bagian.push(
        'TUGAS: ringkas TEKS berikut menjadi 3–5 kalimat kunci (atau 3–5 poin <p>), tanpa menambah informasi baru.',
        data.teks ? `\nTEKS:\n${potong(data.teks)}` : '\n(Tidak ada teks yang ditempel.)',
      );
      break;
    case 'penjelasan':
      peran = 'editor';
      bagian.push(
        'TUGAS: jelaskan sub-bab berikut dengan bahasa sederhana agar peneliti memahaminya. Uraikan: (1) sub-bab ini membahas apa dan mengapa penting, (2) bagian/paragraf utamanya dan fungsi tiap bagian, (3) kesalahan atau kekurangan yang sering terjadi pada sub-bab semacam ini beserta cara memperbaikinya.',
        'Sajikan sebagai <h3> untuk tiap poin lalu <p> penjelasannya. Jangan mengubah atau menambah isi naskah; cukup menjelaskan.',
        data.sub ? `\nJUDUL SUB-BAB:\n${potong(data.sub, 300)}` : '',
        data.isi ? `\nISI SUB-BAB SAAT INI:\n${potong(data.isi, 6000)}` : '\n(Belum ada isi sub-bab.)',
      );
      break;
    case 'pustaka':
      peran = 'pustaka';
      bagian.push(
        'TUGAS: susun DAFTAR PUSTAKA gaya APA 7th dari referensi pada DAFTAR REFERENSI di atas (urut alfabetis penulis).',
        'Satu entri satu <p>. Bila DOI ada, cantumkan sebagai https://doi.org/…. Jangan menambah referensi di luar daftar.',
      );
      break;
    case 'asisten':
      peran = 'asisten';
      bagian.push(
        'TUGAS: jawab PERTANYAAN peneliti berikut dengan ringkas, praktis, dan metodis (maksimal 4 paragraf <p>).',
        'Gunakan konteks proyek dan daftar referensi di atas. Bila pertanyaan butuh data yang tidak tersedia, jelaskan langkah memperolehnya.',
        data.tanya ? `\nPERTANYAAN PENELITI:\n${potong(data.tanya, 2000)}` : '\n(Pertanyaan kosong.)',
      );
      break;
    default:
      bagian.push(`TUGAS: ${m.deskripsi}`);
  }

  if (arahan) bagian.push(`\nARAHAN TAMBAHAN DARI PENELITI (utamakan):\n${arahan}`);
  if (tugas === 'subbab') bagian.push('\nKeluarkan hanya HTML <p>…</p>.');
  if (tugas === 'penjelasan') bagian.push('\nKeluarkan hanya HTML <h3>…</h3> dan <p>…</p>.');

  return { tugas: m.id, nama: m.nama, sistem: sistem(peran), prompt: [konteks, '', ...bagian].filter(Boolean).join('\n') };
}

// ---------- pratinjau untuk halaman admin ---------------------------------
export function pratinjauPrompt(db, proyekId = '') {
  const proyek = (db?.proyek || []).find((p) => p.id === proyekId) || (db?.proyek || [])[0] || {
    judul: 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan',
    metode: 'Kuantitatif', jenis: 'Skripsi', jenjang: 'S1', kampus: 'Universitas Contoh', jurusan: 'Manajemen', kota: 'Medan',
  };
  const referensi = (db?.referensiProyek?.[proyek.id] || []).slice(0, 6);
  const bab = proyek?.bab?.[0];
  const namaSub = bab?.sub?.[0]?.judul || 'Latar Belakang Masalah';
  const isi = (bab?.sub || []).filter((s) => s.konten).map((s) => `${s.judul}: ${String(s.konten).replace(/<[^>]*>/g, ' ')}`).join(' ').slice(0, 800);
  return daftarTugasPrompt().map((t) => {
    const p = susunPromptTugas({
      tugas: t.id, proyek, bab: 1, sub: namaSub, referensi,
      data: { subbab: (bab?.sub || []).map((s) => s.judul), isi, teks: '(teks yang ditempel peneliti)', tanya: 'Bagaimana cara menentukan jumlah sampel yang tepat?' },
    });
    return { ...t, sistem: p.sistem, prompt: p.prompt, panjangSistem: p.sistem.length, panjangPrompt: p.prompt.length };
  });
}
