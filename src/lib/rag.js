// ============================================================================
// RAG REFERENSI — mengambil referensi NYATA dari sumber luar (Crossref, OpenAlex,
// DOAJ, Semantic Scholar, SINTA) supaya sitasi di naskah tidak halusinasi.
// Semua fungsi TAHAN-OFFLINE: bila jaringan mati, mengembalikan { ok:false, galat }
// dan tidak pernah melempar exception ke pemanggil.
// Hasil disimpan di db.referensiProyek[proyekId] (lihat server/actions/ai.js).
// ============================================================================
import { REFERENSI } from './seed/referensi.js';

const UA = 'MantraRiset/1.0 (mailto:andraexcell@gmail.com)';
const TIMEOUT = 12000;

export const SUMBER = { CROSSREF: 'Crossref', OPENALEX: 'OpenAlex', DOAJ: 'DOAJ', SEMANTIC: 'Semantic Scholar', SINTA: 'SINTA', UNGGAHAN: 'Unggahan', REKAMAN: 'Rekaman' };

function bersih(teks = '') {
  return String(teks).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function namaPertama(a = []) {
  if (!a.length) return 'Tanpa penulis';
  return a
    .slice(0, 3)
    .map((p) => (p.family ? `${p.family}, ${String(p.given || '').split(' ').map((x) => x[0] || '').join('. ').trim()}`.trim() : p.name || ''))
    .filter(Boolean)
    .join('; ');
}

async function ambilJson(url, opsi = {}) {
  // Jaringan bisa flaky: coba ulang sekali untuk kegagalan jaringan (bukan galat HTTP).
  const percobaan = opsi.ulang ?? 2;
  let galatTerakhir = '';
  for (let i = 0; i < percobaan; i += 1) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, Accept: 'application/json', ...(opsi.headers || {}) },
        signal: AbortSignal.timeout(opsi.timeout || TIMEOUT),
        cache: 'no-store',
      });
      if (!res.ok) {
        const pesan = res.status === 429 ? 'Permintaan dibatasi sumber (429). Coba lagi beberapa saat lagi.' : `Sumber menolak permintaan (${res.status}).`;
        return { ok: false, galat: pesan, status: res.status };
      }
      return { ok: true, data: await res.json() };
    } catch (e) {
      const m = String(e?.message || e);
      galatTerakhir = /timeout|abort/i.test(m) ? 'Waktu habis menghubungi sumber referensi (jaringan lambat/offline).' : 'Tidak dapat menghubungi sumber referensi — periksa koneksi internet.';
      if (i + 1 < percobaan) await new Promise((r) => setTimeout(r, 900));
    }
  }
  return { ok: false, galat: galatTerakhir };
}

// ---------- normalisasi satu bentuk referensi internal ----------------------
export function normalkan(r = {}) {
  const doi = String(r.doi || '').replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim();
  const penulis = String(r.penulis || r.author || '').trim();
  const judul = bersih(r.judul || r.title || '(tanpa judul)');
  const tahun = String(r.tahun || (Array.isArray(r.tanggal) ? r.tanggal[0] : r.tanggal) || r.year || '').slice(0, 4);
  return {
    id: r.id || (doi ? `doi:${doi}` : `t:${judul.slice(0, 60)}:${tahun}`),
    penulis: penulis || 'Tanpa penulis',
    tahun,
    judul,
    jurnal: bersih(r.jurnal || r.venue || r.penerbit || ''),
    doi,
    abstrak: bersih(r.abstrak || r.abstract || '').slice(0, 700),
    kataKunci: r.kataKunci || [],
    sumber: r.sumber || SUMBER.CROSSREF,
    url: r.url || (doi ? `https://doi.org/${doi}` : ''),
    sitasi: r.sitasi,
    terverifikasi: r.terverifikasi || false,
  };
}

// ---------- Crossref --------------------------------------------------------
export async function cariCrossref(kueri = '', { limit = 15, tahun = '' } = {}) {
  if (!String(kueri).trim()) return { ok: false, galat: 'Kata kunci kosong.', hasil: [] };
  const q = new URLSearchParams({ 'query.bibliographic': String(kueri).trim(), rows: String(Math.min(limit, 25)), select: 'DOI,title,author,issued,container-title,abstract,type,URL', mailto: 'andraexcell@gmail.com' });
  if (tahun) q.set('filter', `from-pub-date:${tahun}-01-01`);
  const r = await ambilJson(`https://api.crossref.org/works?${q.toString()}`);
  if (!r.ok) return { ok: false, galat: r.galat, hasil: [] };
  const items = r.data?.message?.items || [];
  const hasil = items
    .filter((it) => (it.type === 'journal-article' || it.type === 'proceedings-article' || it.type === 'book-chapter') && it.title?.[0])
    .map((it) =>
      normalkan({
        penulis: namaPertama(it.author || []),
        tahun: it.issued?.['date-parts']?.[0]?.[0],
        judul: it.title?.[0],
        jurnal: it['container-title']?.[0],
        doi: it.DOI,
        abstrak: it.abstract,
        sumber: SUMBER.CROSSREF,
        url: it.URL,
      }),
    );
  return { ok: true, hasil, galat: '' };
}

// ---------- Semantic Scholar -----------------------------------------------
export async function cariSemanticScholar(kueri = '', { limit = 15 } = {}) {
  if (!String(kueri).trim()) return { ok: false, galat: 'Kata kunci kosong.', hasil: [] };
  const q = new URLSearchParams({ query: String(kueri).trim(), limit: String(Math.min(limit, 20)), fields: 'title,authors,year,venue,externalIds,abstract,url' });
  const r = await ambilJson(`https://api.semanticscholar.org/graph/v1/paper/search?${q.toString()}`);
  if (!r.ok) return { ok: false, galat: r.galat, hasil: [] };
  const items = r.data?.data || [];
  const hasil = items
    .filter((it) => it.title)
    .map((it) =>
      normalkan({
        penulis: (it.authors || []).slice(0, 3).map((a) => a.name).join('; '),
        tahun: it.year,
        judul: it.title,
        jurnal: it.venue,
        doi: it.externalIds?.DOI,
        abstrak: it.abstract,
        sumber: SUMBER.SEMANTIC,
        url: it.url,
      }),
    );
  return { ok: true, hasil, galat: '' };
}

// ---------- OpenAlex (tanpa kunci; kolam "polite" via mailto) ----------------
export async function cariOpenAlex(kueri = '', { limit = 15, tahun = '' } = {}) {
  if (!String(kueri).trim()) return { ok: false, galat: 'Kata kunci kosong.', hasil: [] };
  const q = new URLSearchParams({ search: String(kueri).trim(), per_page: String(Math.min(limit, 50)), mailto: 'andraexcell@gmail.com' });
  if (tahun) q.set('filter', `from_publication_date:${tahun}-01-01`);
  const r = await ambilJson(`https://api.openalex.org/works?${q.toString()}`);
  if (!r.ok) return { ok: false, galat: r.galat, hasil: [] };
  const items = r.data?.results || [];
  const hasil = items
    .filter((it) => it.title)
    .map((it) =>
      normalkan({
        penulis: (it.authorships || []).slice(0, 3).map((a) => a?.author?.display_name).filter(Boolean).join('; '),
        tahun: it.publication_year,
        judul: it.title,
        jurnal: it.primary_location?.source?.display_name || it.host_venue?.display_name,
        doi: String(it.doi || '').replace(/^https?:\/\/doi\.org\//i, ''),
        abstrak: it.abstract_inverted_index ? abstrakDariIndeks(it.abstract_inverted_index) : '',
        sumber: SUMBER.OPENALEX,
        url: it.doi || it.id,
      }),
    );
  return { ok: true, hasil, galat: '' };
}

// OpenAlex menyimpan abstrak sebagai indeks kata → susun ulang jadi kalimat.
function abstrakDariIndeks(indeks) {
  try {
    const posisi = [];
    for (const [kata, idx] of Object.entries(indeks || {})) {
      for (const p of idx) posisi.push([p, kata]);
    }
    return posisi.sort((a, b) => a[0] - b[0]).map((x) => x[1]).join(' ').slice(0, 900);
  } catch {
    return '';
  }
}

// ---------- DOAJ (akses terbuka; tanpa kunci) --------------------------------
export async function cariDoaj(kueri = '', { limit = 15 } = {}) {
  if (!String(kueri).trim()) return { ok: false, galat: 'Kata kunci kosong.', hasil: [] };
  const q = new URLSearchParams({ pageSize: String(Math.min(limit, 50)) });
  const r = await ambilJson(`https://doaj.org/api/search/articles/${encodeURIComponent(String(kueri).trim())}?${q.toString()}`);
  if (!r.ok) return { ok: false, galat: r.galat, hasil: [] };
  const items = r.data?.results || [];
  const hasil = items
    .filter((it) => it.bibjson?.title)
    .map((it) => {
      const b = it.bibjson || {};
      return normalkan({
        penulis: (b.author || []).slice(0, 3).map((a) => a.name).filter(Boolean).join('; '),
        tahun: b.year,
        judul: b.title,
        jurnal: b.journal?.title,
        doi: (b.identifier || []).find((x) => x.type === 'doi')?.id,
        abstrak: b.abstract,
        sumber: SUMBER.DOAJ,
        url: (b.link || [])[0]?.url,
      });
    });
  return { ok: true, hasil, galat: '' };
}

// ---------- SINTA (tanpa API publik → pakai katalog lokal replika) ----------
export async function cariSinta(kueri = '', { limit = 15 } = {}) {
  const q = String(kueri).toLowerCase().trim();
  const hasil = REFERENSI.filter((r) => String(r.indeks || '').startsWith('SINTA'))
    .filter((r) => !q || q.split(/\s+/).every((w) => `${r.judul} ${r.penulis} ${r.jurnal} ${(r.kataKunci || []).join(' ')}`.toLowerCase().includes(w)))
    .slice(0, limit)
    .map((r) => normalkan({ ...r, sumber: SUMBER.SINTA }));
  return { ok: true, hasil, galat: 'SINTA tidak menyediakan API publik; hasil diambil dari katalog jurnal SINTA pada replika ini.' };
}

// ---------- gabung + dedupe -------------------------------------------------
export function gabungReferensi(daftar = []) {
  const peta = new Map();
  for (const r of daftar.filter(Boolean)) {
    const n = normalkan(r);
    const kunci = n.doi ? `doi:${n.doi.toLowerCase()}` : `t:${n.judul.toLowerCase()}`;
    if (!peta.has(kunci)) peta.set(kunci, n);
  }
  return [...peta.values()];
}

export async function cariSemua(kueri, { limit = 24, sumber = ['crossref', 'openalex', 'doaj', 'semantic', 'sinta'] } = {}) {
  const tugas = [];
  if (sumber.includes('crossref')) tugas.push(cariCrossref(kueri, { limit }));
  if (sumber.includes('openalex')) tugas.push(cariOpenAlex(kueri, { limit }));
  if (sumber.includes('doaj')) tugas.push(cariDoaj(kueri, { limit }));
  if (sumber.includes('semantic')) tugas.push(cariSemanticScholar(kueri, { limit }));
  if (sumber.includes('sinta')) tugas.push(cariSinta(kueri, { limit }));
  const hasil = await Promise.all(tugas);
  const catatan = hasil.filter((h) => !h.ok).map((h) => h.galat).filter(Boolean);
  return {
    ok: hasil.some((h) => h.ok && h.hasil.length),
    hasil: gabungReferensi(hasil.flatMap((h) => h.hasil || [])).slice(0, limit),
    galat: catatan[0] || '',
    termasuk: hasil.filter((h) => h.ok && h.hasil?.length).map((h) => h.hasil[0].sumber),
  };
}

// ---------- verifikasi DOI (tombol "Verifikasi") -----------------------------
export async function verifikasiDoi(doi = '') {
  const bersihDoi = String(doi || '').replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim();
  if (!bersihDoi) return { ok: false, ada: false, galat: 'Referensi ini tidak punya DOI — tidak bisa diverifikasi otomatis.' };
  const r = await ambilJson(`https://api.crossref.org/works/${encodeURIComponent(bersihDoi)}`, { timeout: 20000, ulang: 2 });
  if (!r.ok) return { ok: false, ada: false, galat: r.galat };
  const it = r.data?.message;
  if (!it) return { ok: false, ada: false, galat: 'DOI tidak ditemukan di Crossref (kemungkinan referensi tidak nyata).' };
  return {
    ok: true,
    ada: true,
    judul: bersih(it.title?.[0] || ''),
    tahun: String(it.issued?.['date-parts']?.[0]?.[0] || ''),
    jurnal: bersih(it['container-title']?.[0] || ''),
    penulis: namaPertama(it.author || []),
    galat: '',
  };
}

// ---------- sitasi & daftar pustaka (APA 7th) -------------------------------
export function sitasiDalamTeks(ref = {}) {
  const penulis = String(ref.penulis || '').split(';')[0].trim();
  const keluargaAkhir = penulis.includes(',') ? penulis.split(',')[0].trim() : penulis.split(' ').slice(-1)[0];
  const banyak = String(ref.penulis || '').includes(';');
  return `${keluargaAkhir}${banyak ? ' dkk.' : ''} (${ref.tahun || 'n.d.'})`;
}

export function formatDaftarReferensi(refs = []) {
  return refs
    .map((r) => {
      const n = normalkan(r);
      const atas = n.penulis;
      return `${atas} (${n.tahun || 'n.d.'}). ${n.judul}. ${n.jurnal || ''}${n.doi ? ` https://doi.org/${n.doi}` : ''}`.replace(/\s+/g, ' ').trim();
    })
    .join('\n');
}

export function ringkasSumber(refs = []) {
  const peta = {};
  for (const r of refs) peta[r.sumber || 'Lain'] = (peta[r.sumber || 'Lain'] || 0) + 1;
  return peta;
}
