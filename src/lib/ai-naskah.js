// ============================================================================
// AI NASKAH — jembatan antara provider AI (ai-provider.js) dan penyusun prompt
// (prompt-naskah.js). Dipakai oleh: generateSubbabAction/generateBabAction
// (non-streaming) dan route /api/ai/generate (streaming per paragraf).
// Sitasi hanya diambil dari referensi NYATA: hasil RAG proyek (db.referensiProyek)
// atau katalog referensi replika yang relevan dengan judul.
// ============================================================================
import { konfigDari, aiSiap, alasanBelumSiap, tanyaAi, jalurAi } from './ai-provider.js';
import { promptSubbab, sistemNaskah, rapikanNaskahAi, hitungKata, hitungParagraf } from './prompt-naskah.js';
import { susunPromptTugas } from './prompt-mesin.js';
import { catatLogAi, perkiraToken } from './ai-log.js';
import { analisisJudul } from './judul.js';
import { REFERENSI } from './seed/referensi.js';

// Ambil referensi "boleh dikutip" untuk satu proyek.
// Prioritas: hasil RAG tersimpan (nyata + ber-DOI) → katalog replika yang relevan.
export function referensiUntukProyek(db, proyek = {}, maks = 12) {
  const tersimpan = (db?.referensiProyek?.[proyek.id] || []).filter((r) => r && r.judul);
  if (tersimpan.length) return tersimpan.slice(0, maks);
  if (proyek.referensiDari === 'tidak') return [];
  const A = analisisJudul(proyek.judul || '');
  const kata = [...(A.bebas || []), A.terikat, A.mediasi]
    .join(' ')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3);
  const skor = (r) => {
    const teks = `${r.judul} ${r.penulis} ${r.jurnal} ${(r.kataKunci || []).join(' ')}`.toLowerCase();
    return kata.reduce((a, w) => a + (teks.includes(w) ? 1 : 0), 0);
  };
  return REFERENSI.map((r) => ({ r, s: skor(r) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || Number(b.r.tahun || 0) - Number(a.r.tahun || 0))
    .slice(0, maks)
    .map((x) => x.r);
}

// Siapkan sistem + prompt untuk satu sub-bab.
export function susunPromptSubbab({ db, proyek, bab, sub, arahan = '' }) {
  const konfig = konfigDari(db);
  const jalur = jalurAi(db);
  const referensi = referensiUntukProyek(db, proyek, 12);
  const prompt = promptSubbab({
    proyek,
    bab,
    sub,
    arahan,
    referensi,
    minParagraf: konfig.minParagraf || 4,
  });
  return { konfig, jalur, sistem: sistemNaskah(), prompt, referensi, siap: jalur.length > 0, alasan: jalur.length ? '' : alasanBelumSiap(konfig) };
}

// Siapkan sistem + prompt untuk TUGAS apa pun (lihat prompt-mesin.js).
// tugas: 'subbab' | 'bab' | 'kerangka' | 'abstrak' | 'rumusan' | 'hipotesis' | 'tinjauan'
//        | 'analisis' | 'kata-kunci' | 'parafrase' | 'ringkas' | 'pustaka' | 'asisten'
export function susunTugas({ db, proyek, tugas = 'subbab', bab = 1, sub = '', arahan = '', data = {} }) {
  const konfig = konfigDari(db);
  const jalur = jalurAi(db);
  const referensi = referensiUntukProyek(db, proyek, 12);
  const p = susunPromptTugas({
    tugas,
    proyek,
    bab,
    sub,
    arahan,
    referensi,
    data,
    minParagraf: konfig.minParagraf || 4,
  });
  return {
    konfig,
    jalur,
    tugasId: p.tugas,
    namaTugas: p.nama,
    sistem: p.sistem,
    prompt: p.prompt,
    referensi,
    siap: jalur.length > 0,
    alasan: jalur.length ? '' : alasanBelumSiap(konfig),
  };
}

// Jalankan satu tugas AI (non-streaming) dengan prompt sesuai jenis tugas.
export async function tulisTugasAi({ db, proyek, tugas = 'subbab', bab = 1, sub = '', arahan = '', data = {}, pengguna = '', kredit = 0 }) {
  const s = susunTugas({ db, proyek, tugas, bab, sub, arahan, data });
  if (!s.siap) return { ok: false, galat: s.alasan || 'AI belum siap.' };

  const r = await tanyaAi(s.jalur, { sistem: s.sistem, prompt: s.prompt });
  if (!r.ok) {
    catatLogAi(db, {
      jenis: `tugas:${s.tugasId}`, penyedia: r.penyedia || s.konfig.penyedia, model: r.model || s.konfig.model, penyediaUrl: s.konfig.baseUrl,
      pengguna, proyek: proyek.judul, sub, ok: false, catatan: r.galat,
    });
    return { ok: false, galat: r.galat };
  }
  const konten = rapikanNaskahAi(r.teks);
  const kata = hitungKata(konten);
  const paragraf = hitungParagraf(konten);
  const token = r.token?.masuk || r.token?.keluar ? r.token : perkiraToken(konten, s.prompt);
  catatLogAi(db, {
    jenis: `tugas:${s.tugasId}`, penyedia: s.konfig.penyedia, model: r.model || s.konfig.model, penyediaUrl: s.konfig.baseUrl,
    pengguna, proyek: proyek.judul, sub, tokenMasuk: token.masuk, tokenKeluar: token.keluar,
    kredit, kata, paragraf, ms: r.ms,
  });
  return { ok: true, tugas: s.tugasId, nama: s.namaTugas, konten, kata, paragraf, token, model: r.model || s.konfig.model, referensi: s.referensi.length, ms: r.ms };
}

// Tulis satu sub-bab dengan AI (non-streaming). Mengembalikan { ok, konten, ... }.
export async function tulisSubbabAi({ db, proyek, bab, sub, arahan = '', pengguna = '', kredit = 0 }) {
  const s = susunPromptSubbab({ db, proyek, bab, sub, arahan });
  if (!s.siap) return { ok: false, galat: s.alasan || 'AI belum siap.' };

  const r = await tanyaAi(s.jalur, { sistem: s.sistem, prompt: s.prompt });
  if (!r.ok) {
    catatLogAi(db, {
      jenis: 'tulis', penyedia: r.penyedia || s.konfig.penyedia, model: r.model || s.konfig.model, penyediaUrl: s.konfig.baseUrl,
      pengguna, proyek: proyek.judul, sub, ok: false, catatan: r.galat,
    });
    return { ok: false, galat: r.galat };
  }
  const konten = rapikanNaskahAi(r.teks);
  const kata = hitungKata(konten);
  const paragraf = hitungParagraf(konten);
  const token = r.token?.masuk || r.token?.keluar ? r.token : perkiraToken(konten, s.prompt);
  catatLogAi(db, {
    jenis: 'tulis', penyedia: s.konfig.penyedia, model: r.model || s.konfig.model, penyediaUrl: s.konfig.baseUrl,
    pengguna, proyek: proyek.judul, sub, tokenMasuk: token.masuk, tokenKeluar: token.keluar,
    kredit, kata, paragraf, ms: r.ms,
  });
  return { ok: true, konten, kata, paragraf, token, model: r.model || s.konfig.model, referensi: s.referensi.length, ms: r.ms };
}
