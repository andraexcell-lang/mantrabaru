import { REFERENSI } from './seed/referensi.js';

export function cariReferensi({ kataKunci = '', tahun = 'Semua', indeks = 'Semua', bahasa = 'Semua', limit = 20 }) {
  const q = String(kataKunci).toLowerCase().trim();
  return REFERENSI.filter((r) => {
    const teks = (r.judul + ' ' + r.penulis + ' ' + r.jurnal + ' ' + r.kataKunci.join(' ') + ' ' + r.abstrak).toLowerCase();
    const cocok = !q || q.split(/\s+/).every((w) => teks.includes(w));
    const tahunOk = tahun === 'Semua' || String(r.tahun) === String(tahun);
    const indeksOk = indeks === 'Semua' || (r.indeks === 'SINTA' ? indeks.startsWith('SINTA') && r.kuartil === indeks.replace('SINTA ', '') : indeks.startsWith('Scopus') && r.kuartil === indeks.replace('Scopus ', ''));
    const bahasaOk = bahasa === 'Semua' || (bahasa === 'Inggris' ? /[a-zA-Z]{4,}.*\b(the|and|of|in)\b/i.test(r.judul) : !/\b(the|and|of|in)\b/i.test(r.judul));
    return cocok && tahunOk && indeksOk && (bahasa === 'Semua' || bahasaOk);
  }).slice(0, limit);
}

export function keRIS(items = []) {
  return items.map((r) => {
    const [a, b] = r.penulis.split('&').map((s) => s.trim());
    return [
      'TY  - JOUR',
      `TI  - ${r.judul}`,
      a ? `AU  - ${a}` : '',
      b ? `AU  - ${b}` : '',
      `JO  - ${r.jurnal}`,
      `PY  - ${r.tahun}`,
      `DO  - ${r.doi}`,
      `AB  - ${r.abstrak}`,
      ...r.kataKunci.map((k) => `KW  - ${k}`),
      'ER  - ',
      '',
    ].filter(Boolean).join('\r\n');
  }).join('\r\n');
}

export function keCSV(items = []) {
  const head = ['Judul', 'Penulis', 'Jurnal', 'Tahun', 'DOI', 'Indeks', 'Kuartil', 'Sitasi'];
  const rows = items.map((r) => [r.judul, r.penulis, r.jurnal, r.tahun, r.doi, r.indeks, r.kuartil, r.sitasi]);
  return [head, ...rows].map((row) => row.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
}

export function cariEbook(q = '', bidang = 'Semua') {
  return [
    { id: 'e1', judul: 'Metodologi Penelitian Kuantitatif', penulis: 'Sugiyono', tahun: 2022, penerbit: 'Alfabeta', bidang: 'Metodologi', halaman: 456 },
    { id: 'e2', judul: 'Metode Penelitian Kualitatif', penulis: 'Creswell, J. W.', tahun: 2021, penerbit: 'Sage', bidang: 'Metodologi', halaman: 388 },
    { id: 'e3', judul: 'Analisis Data Multivariat dengan SPSS', penulis: 'Ghozali, I.', tahun: 2023, penerbit: 'Badan Penerbit UNDIP', bidang: 'Statistika', halaman: 312 },
    { id: 'e4', judul: 'Structural Equation Modeling dengan SmartPLS', penulis: 'Hair, J. F., et al.', tahun: 2022, penerbit: 'Springer', bidang: 'Statistika', halaman: 274 },
    { id: 'e5', judul: 'Educational Research: Planning, Conducting, and Evaluating', penulis: 'Creswell, J. W.', tahun: 2020, penerbit: 'Pearson', bidang: 'Pendidikan', halaman: 512 },
    { id: 'e6', judul: 'Manajemen Sumber Daya Manusia', penulis: 'Hasibuan, M. S. P.', tahun: 2021, penerbit: 'Bumi Aksara', bidang: 'Manajemen', halaman: 298 },
    { id: 'e7', judul: 'Digital Marketing Strategy', penulis: 'Kingsnorth, S.', tahun: 2022, penerbit: 'Kogan Page', bidang: 'Manajemen', halaman: 356 },
    { id: 'e8', judul: 'Artificial Intelligence: A Modern Approach', penulis: 'Russell, S., & Norvig, P.', tahun: 2021, penerbit: 'Pearson', bidang: 'Teknologi', halaman: 1136 },
  ].filter((b) => (!q || (b.judul + b.penulis).toLowerCase().includes(String(q).toLowerCase())) && (bidang === 'Semua' || b.bidang === bidang));
}