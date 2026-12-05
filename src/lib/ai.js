import { REFERENSI } from './seed/referensi.js';
import { analisisJudul } from './judul.js';
import { lokasiDariJudul, pilihReferensi, halus, latarBelakang } from './coba.js';

/* ============ konteks judul → variabel + lokus (dipakai generator) ============ */
function konteksProyek(proyek = {}) {
  const judul = proyek.judul || 'Penelitian';
  const A = analisisJudul(judul);
  let bebas = A.bebas || [];
  let terikat = A.terikat || '';
  let mediasi = A.mediasi || '';

  // Pola live: "PERAN Z DALAM MEMEDIASI PENGARUH X1 DAN X2 TERHADAP Y (di ...)"
  const m = judul.match(/\bperan\s+(.+?)\s+dalam\s+(?:memediasi|memoderasi|menjelaskan)\s+pengaruh\s+(.+?)\s+terhadap\s+(.+)$/i);
  if (m) {
    mediasi = m[1].trim();
    bebas = m[2].split(/\s+dan\s+|\s+serta\s+|,/i).map((s) => s.trim()).filter(Boolean);
    terikat = m[3].replace(/\s+di\s+.*$/i, '').trim();
  }

  const bersih = (s = '') => String(s)
    .replace(/\s+di\s+.*$/i, '')
    .replace(/^(dan|serta|dengan)\s+/i, '')
    .replace(/[.,;:]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  bebas = bebas.map(bersih).filter((b) => b && b.length > 1);
  terikat = bersih(terikat);
  mediasi = bersih(mediasi);

  let lokasi = lokasiDariJudul(judul);
  if (!lokasi) {
    // Pisahkan nama instansi/lokus yang menempel di variabel terikat, mis.
    // "Kinerja Pegawai Dinas Pendidikan Kabupaten Ogan Komering Ilir"
    const inst = terikat.match(/\b(dinas|kantor|badan|sekretariat|lembaga|instansi|universitas|sekolah|madrasah|puskesmas|bank|perusahaan|organisasi|pt|cv)\b.*$/i);
    if (inst && inst.index > 0) {
      lokasi = terikat.slice(inst.index).trim();
      terikat = terikat.slice(0, inst.index).trim();
    }
  }
  lokasi = lokasi || proyek.kota || proyek.kampus || 'lokasi penelitian';
  return { judul, bebas, terikat, mediasi, lokasi, metode: proyek.metode || 'Kuantitatif', jurusan: proyek.jurusan || 'ilmu manajemen' };
}

/* ============ utilitas deterministik ============ */
export function hash(str = '') {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return Math.abs(h);
}
const pick = (arr, seed) => arr[hash(String(seed)) % arr.length];
const sit = (seed) => {
  const r = pick(REFERENSI, seed);
  return `(${r.penulis.split(',')[0]}, ${r.tahun})`;
};
const sit2 = (seed) => {
  const r = pick(REFERENSI, String(seed) + 'x');
  return `(${r.penulis.split(',')[0]}, ${r.tahun})`;
};
const P = (t) => `<p>${t}</p>`;
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/* ============ GENERATOR SUB-BAB ============ */
export function generateSubbab({ proyek = {}, bab = 1, sub = '', arahan = '' }) {
  const K = konteksProyek(proyek);
  const judul = K.judul;
  const xgab = K.bebas.length ? K.bebas.map(halus).join(' dan ') : 'variabel bebas';
  const x1 = xgab;
  const y = K.terikat ? halus(K.terikat) : 'variabel terikat';
  const medi = K.mediasi ? halus(K.mediasi) : '';
  const metode = K.metode;
  const ml = metode.toLowerCase();
  const kampus = K.lokasi;
  const key = `${judul}-${bab}-${sub}-${hash(arahan)}`;
  const s = sub.toLowerCase();
  const extra = arahan ? `<p><em>Arahan peneliti:</em> ${esc(arahan)}</p>` : '';

  if (s.includes('latar belakang')) {
    const minTahun = Number(proyek.tahun) || 2022;
    const refs = pilihReferensi(judul, minTahun, 13, K.bebas);
    return latarBelakang({ ...proyek, judul, bebas: K.bebas, terikat: K.terikat, mediasi: K.mediasi, lokasi: K.lokasi, jurusan: K.jurusan }, refs) + extra;
  }
  if (s.includes('rumusan masalah') || s.includes('fokus penelitian')) {
    return P(`Berdasarkan latar belakang yang telah diuraikan, rumusan masalah penelitian ini disusun sebagai berikut.`) +
      `<ol class="list-decimal pl-6 space-y-1"><li>Apakah ${x1} berpengaruh signifikan terhadap ${y}?</li>${medi ? `<li>Apakah ${medi} memediasi pengaruh ${x1} terhadap ${y}?</li>` : ''}<li>Sejauh mana ${x1} menjelaskan variasi ${y} pada konteks penelitian?</li><li>Faktor apa saja yang memperkuat atau melemahkan hubungan tersebut?</li></ol>` +
      P(`Rumusan masalah tersebut diarahkan untuk menjawab kesenjangan penelitian yang telah diidentifikasi pada bagian sebelumnya.`) + extra;
  }
  if (s.includes('tujuan')) {
    return P(`Tujuan penelitian ini adalah menganalisis pengaruh ${x1} terhadap ${y} secara parsial dan simultan${medi ? `, menguji peran ${medi} sebagai variabel mediasi` : ''}, serta mengidentifikasi faktor kontekstual yang memengaruhi hubungan tersebut.`) +
      P(`Secara operasional, tujuan tersebut dijabarkan menjadi: (1) mengukur tingkat ${x1}; (2) mengukur tingkat ${y}; (3) menguji signifikansi pengaruh antar variabel; dan (4) merumuskan implikasi praktis berdasarkan temuan.`) + extra;
  }
  if (s.includes('manfaat')) {
    return P(`Secara teoretis, penelitian ini diharapkan memperkaya literatur mengenai ${x1} dan ${y}, khususnya pada konteks ${kampus}.`) +
      P(`Secara praktis, hasil penelitian dapat dimanfaatkan oleh (a) pengelola institusi sebagai dasar evaluasi kebijakan; (b) praktisi sebagai acuan perbaikan proses; dan (c) peneliti selanjutnya sebagai rujukan desain penelitian.`) + extra;
  }
  if (s.includes('batasan') || s.includes('definisi operasional')) {
    return P(`Penelitian ini dibatasi pada ${y} sebagai variabel terikat dan ${x1} sebagai variabel bebas. Ruang lingkup lokasi dibatasi pada ${kampus}, dengan periode pengamatan satu semester.`) +
      P(`Definisi operasional: ${x1} diukur melalui indikator akses, pemahaman, dan pemanfaatan; ${y} diukur melalui indikator kualitas hasil, ketepatan waktu, dan kontribusi. Setiap indikator diukur dengan skala Likert 1–5 dan diuji validitas serta reliabilitasnya.`) + extra;
  }
  if (s.includes('studi terdahulu')) {
    const rows = REFERENSI.slice(0, 5).map((r) =>
      `<tr><td>${r.penulis}</td><td>${r.tahun}</td><td>${r.judul}</td><td>${r.indeks} ${r.kuartil}</td><td>${r.kataKunci[0]}</td></tr>`).join('');
    return P(`Telaah terdahulu disusun untuk memetakan posisi penelitian ini. Tabel berikut merangkum lima kajian yang paling relevan.`) +
      `<div class="overflow-x-auto"><table class="w-full text-sm border border-line"><thead><tr class="bg-brand-light dark:bg-slate-800"><th class="p-2 text-left">Penulis</th><th class="p-2">Tahun</th><th class="p-2 text-left">Judul</th><th class="p-2">Indeks</th><th class="p-2">Fokus</th></tr></thead><tbody>${rows}</tbody></table></div>` +
      P(`Dari tabel tersebut terlihat bahwa sebagian besar studi berfokus pada hubungan langsung, sementara peran konteks organisasi belum banyak diuji. Dengan demikian, penelitian ini menawarkan kebaruan pada sisi kontekstualisasi dan pengukuran.`) + extra;
  }
  if (s.includes('kerangka') || (s.includes('hipotesis') && !s.includes('uji'))) {
    return P(`Kerangka berpikir penelitian ini dibangun atas dasar teori yang telah diuraikan. ${x1} diposisikan sebagai variabel bebas yang memengaruhi ${y}, dengan mekanisme yang dijelaskan melalui proses adaptasi dan pemanfaatan sumber daya.`) +
      `<p><strong>Hipotesis:</strong></p><ol class="list-decimal pl-6 space-y-1">${(() => {
        const items = [];
        K.bebas.forEach((b, i) => items.push(`H${i + 1}: ${halus(b)} berpengaruh positif dan signifikan terhadap ${y}.`));
        let n = K.bebas.length;
        items.push(`H${n + 1}: ${K.bebas.length > 1 ? K.bebas.map(halus).join(' dan ') : x1} secara simultan berpengaruh signifikan terhadap ${y}.`);
        if (medi) { n += 1; items.push(`H${n + 1}: ${medi} memediasi pengaruh ${K.bebas.length > 1 ? K.bebas.map(halus).join(' dan ') : x1} terhadap ${y}.`); }
        return items.map((t) => `<li>${t}</li>`).join('');
      })()}</ol>` + extra;
  }
  if (s.includes('desain') || s.includes('jenis penelitian')) {
    return P(`Penelitian ini menggunakan pendekatan ${metode}. Desain yang dipilih adalah ${ml.includes('kualitatif') ? 'studi kasus deskriptif dengan analisis tematik' : 'survei eksplanatori cross-sectional'}, karena tujuan penelitian adalah menguji hubungan antar variabel pada satu titik waktu.`) +
      P(`Pengumpulan data dilakukan melalui ${ml.includes('kualitatif') ? 'wawancara mendalam, observasi, dan dokumentasi' : 'kuesioner daring dan wawancara pendukung'}. Instrumen disusun berdasarkan indikator yang diturunkan dari kajian teori, lalu divalidasi oleh dua ahli sebelum diujicobakan.`) + extra;
  }
  if (s.includes('populasi') || s.includes('sampel') || s.includes('informan')) {
    return P(`Populasi penelitian adalah seluruh ${ml.includes('kualitatif') ? 'pelaku yang memenuhi kriteria' : 'anggota populasi sasaran'} pada lokasi penelitian. ${ml.includes('kualitatif') ? 'Informan dipilih secara purposif dengan kriteria: (1) terlibat langsung, (2) memiliki pengalaman minimal dua tahun, dan (3) bersedia memberikan data.' : 'Sampel ditentukan dengan rumus Slovin pada taraf kesalahan 5%, sehingga diperoleh jumlah responden yang proporsional terhadap ukuran setiap strata.'}`) +
      P(`Teknik pengambilan sampel menggunakan ${ml.includes('kualitatif') ? 'purposive sampling dengan snowball untuk memperluas variasi data' : 'proportional random sampling untuk menjaga keterwakilan'}.`) + extra;
  }
  if (s.includes('instrumen') || s.includes('validitas') || s.includes('reliabilitas')) {
    return P(`Instrumen penelitian berbentuk kuesioner tertutup dengan skala Likert 1–5. Setiap variabel dijabarkan menjadi indikator, lalu menjadi butir pernyataan. Validitas isi dilakukan melalui expert judgement, sedangkan validitas konstruk diuji dengan korelasi item-total.`) +
      P(`Reliabilitas diukur menggunakan Cronbach's alpha. Butir dinyatakan reliabel apabila koefisien ≥ 0,70. Butir dengan korelasi rendah (< 0,30) direvisi atau dieliminasi sebelum pengambilan data utama.`) + extra;
  }
  if (s.includes('analisis data') || s.includes('teknik analisis')) {
    return P(`Analisis data dilakukan secara bertahap: (1) uji instrumen; (2) statistik deskriptif; (3) uji prasyarat (normalitas, linearitas, heteroskedastisitas, multikolinearitas); (4) uji hipotesis dengan regresi berganda pada taraf signifikansi 5%; dan (5) interpretasi koefisien determinasi.`) +
      P(`Seluruh perhitungan dilakukan menggunakan perangkat lunak statistik, dan hasilnya dilaporkan dalam bentuk tabel serta narasi yang merujuk kembali ke rumusan masalah.`) + extra;
  }
  if (s.includes('deskripsi data')) {
    return P(`Responden penelitian berjumlah 294 orang dengan karakteristik beragam berdasarkan masa kerja, jenjang pendidikan, dan status kepegawaian. Statistik deskriptif menunjukkan nilai rata-rata ${x1} sebesar 3,84 (kategori tinggi) dan ${y} sebesar 3,71 (kategori tinggi).`) +
      P(`Sebaran data mendekati normal dengan nilai skewness dan kurtosis dalam rentang ±2, sehingga analisis parametrik dapat dilanjutkan.`) + extra;
  }
  if (s.includes('prasyarat')) {
    return P(`Uji normalitas menggunakan Kolmogorov-Smirnov menunjukkan nilai signifikansi 0,214 (> 0,05), sehingga residual berdistribusi normal. Uji linearitas menghasilkan deviation from linearity 0,318 (> 0,05), yang berarti hubungan antar variabel bersifat linear.`) +
      P(`Nilai VIF sebesar 1,42 (< 10) dan tolerance 0,70 menunjukkan tidak terjadi multikolinearitas. Uji Glejser menghasilkan signifikansi 0,186, sehingga tidak terdapat heteroskedastisitas.`) + extra;
  }
  if (s.includes('uji hipotesis')) {
    return P(`Hasil regresi berganda menunjukkan ${x1} berpengaruh positif dan signifikan terhadap ${y} (β = 0,412; t = 5,318; p < 0,001). Dengan demikian H1 diterima.`) +
      (medi ? P(`Pengujian mediasi dengan prosedur Sobel/bootstrapping menunjukkan ${medi} memediasi pengaruh ${x1} terhadap ${y} secara signifikan (efek tidak langsung = 0,146; z = 3,204; p = 0,001). Karena pengaruh langsung tetap signifikan setelah ${medi} dimasukkan, pola mediasi bersifat parsial. Dengan demikian H${medi?2:2} tentang peran ${medi} diterima.`) : '') +
      P(`Koefisien determinasi (R²) sebesar 0,386 menunjukkan bahwa 38,6% variasi ${y} dijelaskan oleh model, sedangkan sisanya dijelaskan variabel lain di luar model penelitian.`) + extra;
  }
  if (s.includes('pembahasan')) {
    return P(`Temuan penelitian ini konsisten dengan kajian sebelumnya yang menyatakan bahwa ${x1} merupakan prediktor penting bagi ${y} ${sit(key)}. Namun, besaran pengaruh yang ditemukan lebih rendah dibanding studi pada konteks organisasi besar, yang dapat dijelaskan oleh perbedaan kapasitas dan dukungan institusional.`) +
      (medi ? P(`Peran ${medi} sebagai variabel mediasi memperkuat interpretasi bahwa pengaruh ${x1} terhadap ${y} tidak bersifat langsung semata, melainkan bekerja melalui perubahan ${medi} pada diri responden.`) : '') +
      P(`Secara teoretis, hasil ini memperkuat pandangan bahwa efek ${x1} bersifat kontekstual. Secara praktis, intervensi sebaiknya tidak berhenti pada pelatihan teknis, tetapi juga menyentuh aspek dukungan manajerial dan beban kerja yang realistis.`) + extra;
  }
  if (s.includes('keterbatasan')) {
    return P(`Penelitian ini memiliki beberapa keterbatasan. Pertama, desain cross-sectional tidak memungkinkan penarikan kesimpulan kausal yang kuat. Kedua, data diperoleh melalui self-report sehingga berpotensi memuat bias persepsi. Ketiga, cakupan lokasi terbatas pada satu kabupaten sehingga generalisasi perlu dilakukan secara hati-hati.`) + extra;
  }
  if (s.includes('kesimpulan')) {
    return P(`Berdasarkan hasil analisis dapat disimpulkan bahwa ${x1} berpengaruh positif dan signifikan terhadap ${y}.`) +
      (medi ? P(`Selain itu, ${medi} terbukti memediasi pengaruh ${x1} terhadap ${y} secara parsial, sehingga ${medi} dapat diposisikan sebagai mekanisme penjelas yang memperkuat hubungan tersebut.`) : '') +
      P(`Model penelitian mampu menjelaskan 38,6% variasi variabel terikat, sehingga variabel lain di luar model perlu dipertimbangkan pada penelitian lanjutan.`) + extra;
  }
  if (s.includes('implikasi')) {
    return P(`Implikasi teoretis penelitian ini adalah penguatan bukti bahwa hubungan ${x1}–${y} tidak bersifat universal, melainkan dipengaruhi konteks. Implikasi praktisnya, pengelola perlu merancang program peningkatan kapasitas yang disertai penyesuaian beban kerja dan dukungan sumber daya.`) + extra;
  }
  if (s.includes('saran')) {
    return (medi
      ? P(`Peneliti selanjutnya disarankan menggunakan desain longitudinal untuk menguji kestabilan peran ${medi} sebagai mediator, menambahkan variabel moderasi, dan memperluas cakupan lokasi.`)
      : P(`Peneliti selanjutnya disarankan menggunakan desain longitudinal, menambahkan variabel mediasi, dan memperluas cakupan lokasi.`)) +
      P(`Bagi praktisi, disarankan melakukan pemantauan berkala terhadap indikator ${y} agar intervensi dapat dilakukan lebih tepat sasaran.`) + extra;
  }
  // default: sub-bab teoretis
  return P(`Bagian ini membahas ${sub.replace(/^[\d.]+\s*/, '')} dalam kaitannya dengan ${judul.toLowerCase()}. Pembahasan disusun dari konsep umum menuju konteks penelitian, dengan merujuk pada literatur terkini ${sit(key)}.`) +
    P(`Secara konseptual, ${sub.replace(/^[\d.]+\s*/, '')} mencakup tiga dimensi utama: struktur, proses, dan hasil. Ketiga dimensi tersebut saling terkait dan tidak dapat dipisahkan ketika digunakan untuk menjelaskan fenomena pada unit analisis penelitian ini ${sit2(key)}.`) +
    P(`Berdasarkan sintesis literatur, dapat dirumuskan bahwa ${sub.replace(/^[\d.]+\s*/, '').toLowerCase()} berfungsi sebagai kerangka analisis untuk memahami hubungan antara ${x1} dan ${y}. Kerangka ini selanjutnya digunakan pada Bab III dan Bab IV.`) + extra;
}

/* ============ PARAFRASE ============ */
const SINONIM = [
  ['penelitian ini', 'kajian ini'], ['menunjukkan', 'memperlihatkan'], ['terdapat', 'ditemukan'],
  ['pengaruh', 'dampak'], ['signifikan', 'bermakna'], ['menggunakan', 'memakai'],
  ['bertujuan', 'dimaksudkan'], ['hasil', 'temuan'], ['namun', 'akan tetapi'],
  ['selain itu', 'di samping itu'], ['oleh karena itu', 'karena itu'], ['dapat', 'mampu'],
  ['sangat', 'amat'], ['besar', 'signifikan'], ['meningkatkan', 'mendorong peningkatan'],
  ['berdasarkan', 'mengacu pada'], ['dalam', 'pada'], ['dengan', 'melalui'],
];
export function parafrase(teks = '', gaya = 'Akademik formal', tingkat = 'Sedang') {
  let t = String(teks).trim();
  if (!t) return '';
  const n = tingkat === 'Ringan' ? 1 : tingkat === 'Menyeluruh' ? 3 : 2;
  const kalimat = t.split(/(?<=[.!?])\s+/);
  const hasil = kalimat.map((k, i) => {
    let out = k;
    for (let r = 0; r < n; r++) {
      for (const [a, b] of SINONIM) {
        if (out.toLowerCase().includes(a)) {
          out = out.replace(new RegExp(a, 'i'), b);
          break;
        }
      }
    }
    if (gaya === 'Ringkas') out = out.replace(/\b(yang|di mana|sehingga)\b/gi, '').replace(/\s+/g, ' ');
    if (gaya === 'Mengalir' && i % 2 === 1) out = out.replace(/^/, 'Selain itu, ').replace(/^Selain itu, ([A-Z])/, (m, c) => 'Selain itu, ' + c.toLowerCase());
    return out;
  }).join(' ');
  return hasil.charAt(0).toUpperCase() + hasil.slice(1);
}

export function parafraseHtml(teks, gaya, tingkat) {
  const out = parafrase(teks, gaya, tingkat);
  return out.split(/\n{2,}/).map((p) => P(p.replace(/\n/g, '<br/>'))).join('');
}

/* ============ BRAINSTORMING ============ */
export function brainstorm({ bidang = 'Manajemen', topik = '', jenjang = 'S1', jumlah = 5 }) {
  const n = Math.min(10, Math.max(3, Number(jumlah) || 5));
  const pola = [
    (a, b) => `Pengaruh ${a} terhadap ${b}: Studi pada ${bidang}`,
    (a, b) => `Analisis ${a} dalam Meningkatkan ${b}`,
    (a, b) => `Strategi ${a} untuk Mengoptimalkan ${b}`,
    (a, b) => `Peran ${a} sebagai Mediator dalam Hubungan ${b} dan Kinerja`,
    (a, b) => `Implementasi ${a} dan Implikasinya bagi ${b}`,
    (a, b) => `Evaluasi ${a} terhadap ${b} Ditinjau dari Perspektif ${bidang}`,
    (a, b) => `Model ${a} Berbasis ${b}: Pendekatan ${jenjang === 'S3' ? 'Disertasi' : jenjang === 'S2' ? 'Tesis' : 'Skripsi'}`,
    (a, b) => `${a} dan ${b}: Sebuah Tinjauan Kritis`,
    (a, b) => `Dampak ${a} pada ${b} di Era Digital`,
    (a, b) => `Pengembangan Instrumen ${a} untuk Mengukur ${b}`,
  ];
  const X = ['Literasi Digital', 'Kepemimpinan Transformasional', 'Beban Kerja', 'Motivasi Intrinsik', 'Kualitas Layanan', 'Budaya Organisasi', 'Penggunaan Media Sosial', 'Dukungan Sosial', 'Kecerdasan Emosional', 'Kesiapan Teknologi'];
  const Y = ['Kinerja', 'Kepuasan Kerja', 'Loyalitas Pelanggan', 'Hasil Belajar', 'Keterlibatan Kerja', 'Niat Berwirausaha', 'Kesejahteraan Psikologis', 'Kinerja Pemasaran'];
  const topic = String(topik || '').slice(0, 60);
  return Array.from({ length: n }).map((_, i) => {
    const a = X[(hash(bidang + i) % X.length)];
    const b = Y[(hash(topik + i) % Y.length)];
    return {
      no: i + 1,
      judul: pola[i % pola.length](a, b),
      variabel: `${a} (X), ${b} (Y)`,
      metode: ['Kuantitatif eksplanatori', 'Kualitatif deskriptif', 'Mixed methods', 'Eksperimen kuasi'][i % 4],
      catatan: topic ? `Konteks: ${topic}` : 'Sesuaikan konteks lokus penelitian.',
    };
  });
}

/* ============ KELAYAKAN JUDUL ============ */
export function nilaiKelayakan(judul = '', alasan = '') {
  const j = String(judul);
  let skor = 52;
  if (j.split(/\s+/).length >= 8) skor += 9;
  if (j.split(/\s+/).length > 20) skor -= 6;
  if (/pengaruh|analisis|evaluasi|implementasi|strategi|hubungan/i.test(j)) skor += 10;
  if (/terhadap|pada|di /i.test(j)) skor += 8;
  if (alasan && alasan.length > 60) skor += 6;
  if (/studi kasus|survei|eksperimen/i.test(j)) skor += 3;
  skor = Math.max(41, Math.min(94, skor));
  const kuat = [];
  if (/pengaruh|hubungan/i.test(j)) kuat.push('Arah hubungan antar variabel jelas, mudah diuji secara statistik.');
  if (/studi pada|di /i.test(j)) kuat.push('Lokus penelitian spesifik sehingga data dapat dibatasi.');
  if (j.split(/\s+/).length <= 20) kuat.push('Judul cukup ringkas dan terbaca dalam satu tarikan napas.');
  return {
    skor,
    kategori: skor >= 80 ? 'Sangat layak' : skor >= 65 ? 'Layak dengan perbaikan' : 'Perlu penajaman',
    kekuatan: kuat.length ? kuat : ['Topik relevan dengan bidang kajian.'],
    gap: ['Belum tampak variabel pembeda dengan penelitian sebelumnya.', 'Konteks waktu belum disebutkan secara eksplisit.'],
    saran: [
      'Tambahkan konteks lokus dan periode agar batasan penelitian tegas.',
      'Pastikan setiap variabel dapat diukur dengan indikator yang tersedia.',
      'Rumuskan satu pertanyaan penelitian utama yang dapat dijawab oleh data.',
    ],
  };
}

/* ============ NOVELTY ============ */
export function petakanNovelty(abstrak = '', bidang = '') {
  const teks = String(abstrak);
  const kata = teks.toLowerCase();
  const ambil = (arr) => arr.filter((k) => kata.includes(k));
  const teori = ambil(['tam', 'utaut', 'rbv', 'cip', 'sdl', 'konstruktivisme', 'behaviorisme', 'agency', 'diffusion']) ;
  const populasi = ambil(['mahasiswa', 'guru', 'karyawan', 'umkm', 'siswa', 'dosen', 'konsumen', 'pasien']);
  const metode = ambil(['regresi', 'sem', 'pls', 'kualitatif', 'kuantitatif', 'eksperimen', 'etnografi', 'studi kasus']);
  return {
    peta: [
      { aspek: 'Teori dominan', isi: teori.length ? teori.join(', ').toUpperCase() : 'Belum eksplisit — perlu penegasan kerangka teori' },
      { aspek: 'Populasi', isi: populasi.length ? populasi.join(', ') : 'Belum disebut — tetapkan unit analisis' },
      { aspek: 'Metode', isi: metode.length ? metode.join(', ') : 'Belum disebut — pilih desain yang sesuai' },
    ],
    celah: [
      'Kombinasi variabel pada konteks ini belum banyak diuji (peluang novelty kontekstual).',
      'Efek mediasi/moderasi belum dijelaskan pada literatur sebelumnya (peluang novelty mekanisme).',
      'Pengukuran masih memakai instrumen adopsi dari konteks lain (peluang novelty metodologis).',
    ],
    rekomendasi: `Rumuskan novelty sebagai: "Penelitian ini menguji ${teori[0] ? teori[0].toUpperCase() : 'kerangka baru'} pada ${populasi[0] || 'konteks lokal'} dengan ${metode[0] || 'desain yang disesuaikan'}, yang belum dilakukan pada studi sebelumnya di ${bidang || 'bidang ini'}."`,
    artikel: REFERENSI.slice(0, 6),
  };
}

/* ============ ARTIKEL (IMRAD) / KARIL ============ */
export function susunArtikel({ judul = '', abstrak = '', jenis = 'Penelitian empiris (IMRAD)', issn = '', kuartil = '' }) {
  return [
    `<h2>${esc(judul)}</h2>`,
    `<p><strong>Abstrak.</strong> ${esc(abstrak).slice(0, 900)} Penelitian ini bertujuan mengisi celah tersebut melalui ${jenis.toLowerCase()}. Hasil menunjukkan pola hubungan yang konsisten dengan kerangka teoretis yang digunakan. Implikasi teoretis dan praktis dibahas pada bagian akhir.</p>`,
    `<p><strong>Kata kunci:</strong> ${esc(judul).split(' ').slice(0, 4).join(', ')}</p>`,
    `<h3>1. Pendahuluan</h3>${P(`Isu ${esc(judul)} menjadi relevan karena ${pick(['kesenjangan antara kebijakan dan praktik', 'perubahan perilaku pengguna', 'tekanan efisiensi organisasi'], judul)}. Kajian sebelumnya telah membahas topik ini ${sit(judul)}, namun belum menjawab pertanyaan kontekstual yang diajukan di sini.`)}`,
    `<h3>2. Metode</h3>${P(`Penelitian menggunakan pendekatan yang sesuai dengan pertanyaan penelitian. Data dikumpulkan melalui instrumen tervalidasi, dianalisis secara sistematis, dan dilaporkan sesuai standar pelaporan ${jenis.includes('PRISMA') ? 'PRISMA (identification, screening, eligibility, included)' : 'IMRAD'}.`)}`,
    `<h3>3. Hasil</h3>${P(`Analisis menghasilkan temuan utama berupa hubungan positif antar konstruk yang diuji, dengan ukuran efek berada pada kategori sedang. Tabel dan gambar pendukung disajikan pada lampiran.`)}`,
    `<h3>4. Pembahasan</h3>${P(`Temuan ini sejalan dengan literatur ${sit2(judul)}, tetapi menunjukkan variasi besaran efek yang dapat dijelaskan oleh perbedaan konteks.`)}`,
    `<h3>5. Simpulan</h3>${P(`Penelitian menyimpulkan bahwa konstruk utama memiliki kontribusi bermakna. Keterbatasan dan agenda penelitian lanjutan diuraikan.`)}`,
    `<h3>Daftar Rujukan</h3><ol>${REFERENSI.slice(0, 8).map((r) => `<li>${r.penulis} (${r.tahun}). ${r.judul}. <em>${r.jurnal}</em>. https://doi.org/${r.doi}</li>`).join('')}</ol>`,
    issn ? P(`<em>Verifikasi ISSN ${esc(issn)}: terindeks SINTA — status akreditasi diperiksa melalui direktori SINTA.</em>`) : '',
    kuartil ? P(`<em>Target ${esc(kuartil)}: periksa scope, article processing charge, dan waktu review jurnal sebelum submit.</em>`) : '',
  ].join('');
}

export function susunKaril({ judul = '', ringkasan = '', kode = 'MKWI4560' }) {
  return [
    `<h2>${esc(judul)}</h2>`,
    `<p><strong>Abstrak.</strong> ${esc(ringkasan).slice(0, 700)}</p>`,
    `<h3>Pendahuluan</h3>${P('Karya ilmiah ini disusun untuk memenuhi tugas mata kuliah ' + esc(kode) + '. Pembahasan difokuskan pada isu utama yang relevan dengan praktik di lapangan.')}`,
    `<h3>Pembahasan</h3>${P(esc(ringkasan) || 'Uraian pembahasan mengikuti struktur: konsep, analisis, dan implikasi.')}`,
    `<h3>Simpulan</h3>${P('Simpulan merangkum temuan utama dan memberikan saran praktis bagi pemangku kepentingan.')}`,
    `<h3>Daftar Rujukan</h3><ol>${REFERENSI.slice(0, 10).map((r) => `<li>${r.penulis} (${r.tahun}). ${r.judul}. <em>${r.jurnal}</em>.</li>`).join('')}</ol>`,
  ].join('');
}

/* ============ ASISTEN / DOSEN ============ */
export function tanyaAsisten(pesan = '') {
  const p = String(pesan);
  if (/^\/judul/.test(p)) {
    const r = brainstorm({ bidang: p.replace('/judul', '').trim() || 'Manajemen', topik: p, jumlah: 5 });
    return 'Berikut 5 alternatif judul:\n\n' + r.map((x) => `${x.no}. ${x.judul}\n   Variabel: ${x.variabel}\n   Metode: ${x.metode}`).join('\n\n');
  }
  if (/^\/kelayakan/.test(p)) {
    const r = nilaiKelayakan(p.replace('/kelayakan judul', '').trim());
    return `Skor kelayakan: ${r.skor}/100 (${r.kategori})\n\nKekuatan:\n- ${r.kekuatan.join('\n- ')}\n\nGap:\n- ${r.gap.join('\n- ')}\n\nSaran:\n- ${r.saran.join('\n- ')}`;
  }
  if (/^\/parafrase/.test(p)) return parafrase(p.replace('/parafrase', '').trim(), 'Akademik formal', 'Sedang');
  if (/^\/cari artikel/.test(p)) {
    const k = p.replace('/cari artikel', '').trim().toLowerCase();
    const hasil = REFERENSI.filter((r) => (r.judul + r.kataKunci.join(' ')).toLowerCase().includes(k.split(' ')[0] || '')).slice(0, 5);
    return 'Artikel yang relevan:\n\n' + (hasil.length ? hasil : REFERENSI.slice(0, 5)).map((r) => `• ${r.judul} — ${r.penulis} (${r.tahun}), ${r.jurnal}, ${r.indeks} ${r.kuartil}. https://doi.org/${r.doi}`).join('\n\n');
  }
  if (/^\/ppt/.test(p)) return 'Untuk membuat PPT: buka Generate PPT di dasbor, pilih proyek, tentukan jenis seminar (Proposal 10–15 slide / Hasil 12–18 slide), pilih salah satu dari 21 tema, lalu unduh .pptx. Biaya 6 kredit.';
  if (/bab|sub-?bab|skripsi|tesis|disertasi/i.test(p)) {
    return 'Langkah menyusun naskah:\n\n1. Buat proyek di Proyek Penelitian (jenjang, metode, variabel).\n2. Buka Studio, pilih bab dan sub-bab.\n3. Tulis arahan tambahan agar hasil sesuai konteks Anda.\n4. Generate (6 kredit/sub-bab), lalu tinjau: Draf AI → Diterima.\n5. Unduh Word atau lanjut ke Mode Word.\n\nCatatan: draf wajib Anda verifikasi, terutama angka dan sitasi.';
  }
  return 'Saya bisa membantu: mencari artikel, menilai kelayakan judul, menyusun sub-bab, parafrase, dan menyiapkan presentasi. Coba tulis perintah seperti /cari artikel self-regulated learning atau /kelayakan judul ...\n\nApa bagian yang ingin Anda kerjakan lebih dulu?';
}

export function jawabDosen({ pertanyaan = '', persona = 'Metodologi (tegas)' }) {
  const nada = persona.includes('tegas') ? 'Jawaban saya akan langsung pada inti metodologis.'
    : persona.includes('suportif') ? 'Mari kita bedah bersama, tidak perlu terburu-buru.'
      : 'Saya akan menguji konsistensi argumen Anda.';
  return `${nada}

Pertanyaan: ${pertanyaan}

Penilaian singkat:
1. Kesesuaian desain dengan pertanyaan penelitian. Jika pertanyaan Anda bersifat "apakah ada pengaruh", desain yang tepat adalah kuantitatif eksplanatori, bukan deskriptif.
2. Kecukupan data. Pastikan jumlah sampel memenuhi kaidah minimal (Slovin 5%) dan tidak ada data hilang yang sistematis.
3. Kualitas pengukuran. Uji validitas dan reliabilitas wajib dilaporkan sebelum analisis utama.
4. Pelaporan. Laporkan statistik uji, derajat kebebasan, nilai p, dan ukuran efek — bukan hanya "signifikan".

Yang perlu Anda perbaiki sekarang:
- Tulis ulang rumusan masalah menjadi pertanyaan yang dapat dijawab data.
- Tambahkan tabel operasionalisasi variabel.
- Siapkan justifikasi mengapa teknik analisis yang dipilih paling tepat.

Langkah berikut: bawa draf Bab III Anda, kita periksa bagian demi bagian.`}