import JSZip from 'jszip';
import zlib from 'node:zlib';
import { biayaBab } from './harga.js';

/* ============================================================================
 * Pembaca naskah untuk fitur "Impor Skripsi".
 *
 * Live membaca isi berkas (.pdf/.docx) lalu memetakan tiap bab ke struktur
 * proyek. Replika melakukan hal yang sama secara nyata:
 *   - .docx  : ekstrak <w:t> tiap paragraf dari word/document.xml (via JSZip)
 *   - .pdf   : upaya terbaik — buka stream yang ter-deflate dan ambil teks Tj/TJ
 * Lalu teks dibagi menjadi bab & sub-bab (BAB I/II/…, "1.1", gaya heading).
 * ==========================================================================*/

const entitas = (s) =>
  String(s)
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&amp;/g, '&');

/* ---------- .docx ---------- */
export async function ekstrakTeksDocx(buf) {
  const zip = await JSZip.loadAsync(buf);
  const berkas = zip.file('word/document.xml');
  if (!berkas) throw new Error('Berkas .docx tidak memuat word/document.xml.');
  const xml = await berkas.async('string');

  const paras = [];
  for (const m of xml.matchAll(/<w:p\b[\s\S]*?<\/w:p>/g)) {
    const p = m[0];
    const teks = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((t) => t[1]).join('');
    const gayaM = p.match(/<w:pStyle[^>]*w:val="([^"]+)"/);
    paras.push({ teks: entitas(teks), gaya: gayaM ? gayaM[1] : '' });
  }
  return paras;
}

/* ---------- .pdf (upaya terbaik) ---------- */
export function ekstrakTeksPdf(buf) {
  const s = buf.toString('latin1');
  const potongan = [];

  for (const m of s.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)) {
    const mentah = Buffer.from(m[1], 'latin1');
    let isi = null;
    try {
      isi = zlib.inflateSync(mentah).toString('latin1');
    } catch {
      try { isi = zlib.inflateRawSync(mentah).toString('latin1'); } catch { isi = null; }
    }
    if (!isi) continue;

    // Teks dari operator Tj (...) dan TJ [(...) ...] TJ
    for (const t of isi.matchAll(/\(((?:\\.|[^\\()])*)\)\s*Tj/g)) potongan.push(untaikan(t[1]));
    for (const t of isi.matchAll(/\[((?:[^\][]|\\.)*)\]\s*TJ/g)) {
      const dalam = [...t[1].matchAll(/\(((?:\\.|[^\\()])*)\)/g)].map((x) => untaikan(x[1])).join('');
      potongan.push(dalam);
    }
  }

  const teks = potongan.join('\n');
  if (!teks.trim()) return [];
  return teks.split(/\r?\n/).map((baris) => ({ teks: baris, gaya: '' }));
}

function untaikan(s) {
  return String(s).replace(/\\([nrtbf()\\])/g, (_, c) => ({ n: '\n', r: '\r', t: '\t', b: '', f: '' }[c] ?? c));
}

/* ---------- Pemetaan teks -> struktur bab ---------- */
const POLA_BAB = /^\s*BAB\s+([IVXLCDM]+|\d+)\b[\s.:\-]*(.*)$/i;
const POLA_SUB = /^\s*(\d+(?:\.\d+){0,3})\.?\s+(\S.*)$/;
const gayaHeading = (g) => /heading|judul|title/i.test(g || '');
const romawi = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };

export function petakanBab(paras) {
  const baris = (paras || []).map((p) => ({ teks: String(p.teks || '').replace(/\s+/g, ' ').trim(), gaya: p.gaya })).filter((p) => p.teks);

  const babList = [];
  let babAktif = null;

  for (const p of baris) {
    const mb = p.teks.match(POLA_BAB);
    if (mb) {
      const nomorRom = romawi[mb[1].toUpperCase()];
      const nomor = nomorRom || Number(mb[1]) || babList.length + 1;
      babAktif = { nomor, judul: (mb[2] || '').trim() || `Bab ${mb[1]}`, subs: [] };
      babList.push(babAktif);
      continue;
    }
    const ms = p.teks.match(POLA_SUB);
    const subHeading = ms || (gayaHeading(p.gaya) && p.teks.length < 90);
    if (subHeading) {
      if (!babAktif) { babAktif = { nomor: 1, judul: 'Pendahuluan', subs: [] }; babList.push(babAktif); }
      babAktif.subs.push({ judul: ms ? `${ms[1]} ${ms[2]}` : p.teks, konten: [] });
      continue;
    }
    if (!babAktif) { babAktif = { nomor: 1, judul: 'Pendahuluan', subs: [] }; babList.push(babAktif); }
    if (!babAktif.subs.length) babAktif.subs.push({ judul: `${babAktif.nomor}.1 Isi`, konten: [] });
    babAktif.subs[babAktif.subs.length - 1].konten.push(p.teks);
  }

  for (const b of babList) {
    if (!b.subs.length) b.subs.push({ judul: `${b.nomor}.1 Isi`, konten: [] });
    for (const s of b.subs) s.konten = s.konten.join('\n\n');
  }
  return babList;
}

/* Judul proyek: baris non-kosong pertama yang bukan penanda bab. */
export function tebakJudul(paras) {
  for (const p of paras || []) {
    const t = String(p.teks || '').trim();
    if (t && t.length <= 160 && !POLA_BAB.test(t)) return t;
  }
  return '';
}

/* Ubah hasil petakanBab -> struktur bab proyek (mirip buatProyekAction). */
function strukturBab(babList, uid) {
  return babList.slice(0, 8).map((b, i) => {
    const nomor = Number(b.nomor) || i + 1;
    const subs = b.subs.slice(0, 12).map((s, j) => ({
      id: uid('sb'),
      judul: /^\d/.test(s.judul) ? s.judul : `${nomor}.${j + 1} ${s.judul}`,
      status: s.konten ? 'draf' : 'kosong',
      kredit: biayaBab(nomor),
      konten: s.konten ? paragrafKeHtml(s.konten) : '',
    }));
    return { id: 'bab-' + nomor, nomor, judul: b.judul, kredit: biayaBab(nomor), sub: subs };
  });
}

/* Kerangka bab standar bila berkas tak memuat penanda bab apa pun. */
const BAB_STANDAR = [
  { nomor: 1, judul: 'Pendahuluan', subs: ['Latar Belakang', 'Identifikasi Masalah', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan Masalah', 'Sistematika Penulisan'] },
  { nomor: 2, judul: 'Tinjauan Pustaka', subs: ['Landasan Teori', 'Kajian Variabel', 'Penelitian Terdahulu', 'Kerangka Berpikir', 'Hipotesis Penelitian'] },
  { nomor: 3, judul: 'Metodologi', subs: ['Jenis dan Pendekatan Penelitian', 'Populasi dan Sampel', 'Teknik Pengumpulan Data', 'Instrumen Penelitian', 'Teknik Analisis Data'] },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', subs: ['Deskripsi Data', 'Uji Prasyarat Analisis', 'Uji Hipotesis', 'Pembahasan'] },
  { nomor: 5, judul: 'Penutup', subs: ['Kesimpulan', 'Saran'] },
];

function babStandar(uid) {
  return BAB_STANDAR.map((b) => ({
    id: 'bab-' + b.nomor, nomor: b.nomor, judul: b.judul, kredit: biayaBab(b.nomor),
    sub: b.subs.map((s, j) => ({ id: uid('sb'), judul: `${b.nomor}.${j + 1} ${s}`, status: 'kosong', kredit: biayaBab(b.nomor), konten: '' })),
  }));
}

function paragrafKeHtml(teks) {
  return String(teks)
    .split(/\n{2,}/)
    .map((p) => `<p>${p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>`)
    .join('');
}

/**
 * Bangun data proyek dari berkas yang diunggah.
 * @returns {{bab: object[], judul: string, jumlahBab: number, jumlahSub: number, catatan: string[]}}
 */
export function susunProyek({ paras, uid }) {
  const babList = petakanBab(paras);
  const catatan = [];
  let bab;
  if (babList.length) {
    bab = strukturBab(babList, uid);
    catatan.push(`Terdeteksi ${bab.length} bab dari penanda judul pada berkas.`);
  } else {
    bab = babStandar(uid);
    catatan.push('Tidak ada penanda bab yang terbaca — struktur bab standar dipakai, isi berkas dapat disalin ke sub-bab.');
  }
  const jumlahSub = bab.reduce((n, b) => n + b.sub.length, 0);
  const berisi = bab.reduce((n, b) => n + b.sub.filter((s) => s.konten).length, 0);
  catatan.push(`${berisi} dari ${jumlahSub} sub-bab sudah berisi teks dari berkas.`);
  return { bab, judul: tebakJudul(paras), jumlahBab: bab.length, jumlahSub, catatan };
}
