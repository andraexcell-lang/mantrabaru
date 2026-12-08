'use server';
// ============================================================================
// AKSI AI — dipakai halaman admin (/dashboard/admin/ai) dan studio penulisan.
//  • Pengaturan provider (API key, model, suhu)  → admin saja.
//  • Uji sambungan, cari & verifikasi referensi (RAG), tulis sub-bab dengan AI.
// Semua aksi mengembalikan objek { ok, ... } agar mudah dipakai komponen klien.
// ============================================================================
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { AI_DEFAULT, PENYEDIA, penyediaInfo, konfigDari, aiSiap, alasanBelumSiap, konfigPublik, ujiAi, daftarModel, jalurAi, konfigKunci, ringkasKunci } from '@/lib/ai-provider';
import { catatLogAi, ringkasPemakaian } from '@/lib/ai-log';
import { cariSemua, verifikasiDoi, gabungReferensi } from '@/lib/rag';
import { tulisSubbabAi, tulisTugasAi } from '@/lib/ai-naskah';
import { daftarTugasPrompt, pratinjauPrompt } from '@/lib/prompt-mesin';
import { potongKredit } from '@/lib/kredit';
import { biayaBab } from '@/lib/harga';

async function wajibAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?callbackUrl=/dashboard/admin/ai');
  if (user.role !== 'admin') redirect('/dashboard/member');
  return user;
}

const teks = (fd, k, d = '') => String(fd.get(k) ?? d).trim();
const nyala = (fd, k) => ['on', '1', 'true', 'ya'].includes(String(fd.get(k) ?? '').toLowerCase());
const bulat = (fd, k, d) => { const n = Number(fd.get(k)); return Number.isFinite(n) ? Math.trunc(n) : d; };
const desimal = (fd, k, d) => { const n = Number(fd.get(k)); return Number.isFinite(n) ? n : d; };

// ---------- PENGATURAN PROVIDER (ADMIN) --------------------------------------
export async function simpanPengaturanAiAction(fd) {
  await wajibAdmin();
  const db = getDb();
  const lama = db.ai || {};
  const penyedia = teks(fd, 'penyedia') || lama.penyedia || 'ollama';
  const info = penyediaInfo(penyedia);
  const hapusKunci = nyala(fd, 'hapusKunci');
  const kunciBaru = teks(fd, 'apiKey');
  const suhu = Math.min(2, Math.max(0, desimal(fd, 'suhu', lama.suhu ?? 0.6)));
  const maxToken = Math.min(16000, Math.max(200, bulat(fd, 'maxToken', lama.maxToken || 2600)));

  db.ai = {
    ...AI_DEFAULT, ...lama,
    aktif: nyala(fd, 'aktif'),
    penyedia,
    baseUrl: teks(fd, 'baseUrl') || (penyedia !== 'kustom' ? info.baseUrl : ''),
    model: teks(fd, 'model') || info.model || '',
    apiKey: hapusKunci ? '' : (kunciBaru || lama.apiKey || ''),
    suhu,
    maxToken,
    minParagraf: Math.min(12, Math.max(1, bulat(fd, 'minParagraf', lama.minParagraf || 4))),
    pakaiRag: nyala(fd, 'pakaiRag'),
    log: lama.log || [],
    diperbarui: now(),
  };
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  const siap = aiSiap(konfigDari(db));
  return {
    ok: true,
    pesan: hapusKunci && lama.apiKey ? 'Kunci API dihapus & pengaturan disimpan.' : 'Pengaturan AI tersimpan.',
    siap,
    publik: konfigPublik(db),
    ringkas: ringkasPemakaian(db),
  };
}

// ---------- UJI SAMBUNGAN ----------------------------------------------------
export async function ujiAiAction() {
  const user = await wajibAdmin();
  const db = getDb();
  const konfig = konfigDari(db);
  const r = await ujiAi(konfig);
  catatLogAi(db, {
    jenis: 'uji', penyedia: konfig.penyedia, model: konfig.model, penyediaUrl: konfig.baseUrl,
    pengguna: user.email, tokenMasuk: r.token?.masuk, tokenKeluar: r.token?.keluar, ms: r.ms, ok: r.ok,
    catatan: r.ok ? `Uji berhasil — ${r.model}` : r.galat,
  });
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return r.ok
    ? { ok: true, model: r.model, ms: r.ms, token: r.token, jawaban: r.cuplikan, pesan: `Sambungan berhasil (${r.model}, ${r.ms} ms).` }
    : { ok: false, galat: r.galat, pesan: r.galat };
}

// ---------- DAFTAR MODEL ({baseUrl}/models) — admin --------------------------
// Bisa dipakai untuk mencoba Base URL/kunci SEBELUM disimpan.
export async function daftarModelAiAction({ baseUrl = '', apiKey = '', penyedia = '' } = {}) {
  await wajibAdmin();
  const db = getDb();
  const tersimpan = konfigDari(db);
  const info = penyediaInfo(penyedia || tersimpan.penyedia);
  const konfig = {
    ...tersimpan,
    penyedia: penyedia || tersimpan.penyedia,
    baseUrl: (String(baseUrl || '').trim() || tersimpan.baseUrl || info.baseUrl || '').replace(/\/+$/, ''),
    model: tersimpan.model || info.model,
    apiKey: String(apiKey || '').trim() || tersimpan.apiKey || '',
  };
  const r = await daftarModel(konfig);
  catatLogAi(db, {
    jenis: 'daftar-model',
    penyedia: konfig.penyedia,
    model: '-',
    penyediaUrl: konfig.baseUrl,
    ok: r.ok,
    catatan: r.ok ? `${r.jumlah} model terbaca dari ${konfig.baseUrl}/models` : r.galat,
  });
  saveDb();
  return r.ok
    ? { ok: true, model: r.model, jumlah: r.jumlah, baseUrl: konfig.baseUrl, pesan: `${r.jumlah} model ditemukan.` }
    : { ok: false, galat: r.galat, pesan: r.galat, model: [] };
}

// ---------- BANYAK KUNCI AI (FALLBACK) — ADMIN -------------------------------
export async function daftarKunciAiAction() {
  await wajibAdmin();
  const db = getDb();
  return { ok: true, kunci: ringkasKunci(db), jalur: jalurAi(db).length, penyedia: PENYEDIA.map((p) => ({ id: p.id, nama: p.nama, baseUrl: p.baseUrl, model: p.model })) };
}

export async function simpanKunciAiAction(fd) {
  const user = await wajibAdmin();
  const db = getDb();
  const id = teks(fd, 'id');
  const nama = teks(fd, 'nama');
  const penyedia = teks(fd, 'penyedia') || 'kustom';
  const info = penyediaInfo(penyedia);
  const baseUrl = (teks(fd, 'baseUrl') || info.baseUrl || '').replace(/\/+$/, '');
  const model = teks(fd, 'model') || info.model || '';
  const apiKeyMasuk = teks(fd, 'apiKey');
  const aktif = nyala(fd, 'aktif');
  const prioritas = Math.max(1, Math.min(999, bulat(fd, 'prioritas', 100)));

  if (!baseUrl.startsWith('http')) return { ok: false, galat: 'Base URL harus dimulai http:// atau https://' };
  if (!model) return { ok: false, galat: 'Nama model wajib diisi (klik "Ambil daftar model" untuk memilih).' };

  db.aiKunci = db.aiKunci || [];

  // "utama" = mengubah pengaturan utama (form di atas), bukan entri baru.
  if (id === 'utama') {
    db.ai = { ...(db.ai || {}), penyedia, baseUrl, model, ...(apiKeyMasuk ? { apiKey: apiKeyMasuk } : {}) };
  } else if (id) {
    const k = db.aiKunci.find((x) => x.id === id);
    if (!k) return { ok: false, galat: 'Kunci tidak ditemukan.' };
    Object.assign(k, { nama: nama || k.nama, penyedia, baseUrl, model, aktif, prioritas, diperbarui: now() });
    if (apiKeyMasuk) k.apiKey = apiKeyMasuk;
  } else {
    if (!apiKeyMasuk && info.butuhKunci) return { ok: false, galat: 'API key wajib diisi untuk penyedia ini.' };
    db.aiKunci.push({
      id: uid('ak-'),
      nama: nama || `${info.nama} #${db.aiKunci.length + 1}`,
      penyedia, baseUrl, model,
      apiKey: apiKeyMasuk,
      aktif, prioritas,
      dibuat: now(),
      dibuatOleh: user.email,
      statusTerakhir: '', terakhir: null,
    });
  }
  saveDb();
  catatLogAi(db, { jenis: 'simpan-kunci', penyedia, model, penyediaUrl: baseUrl, pengguna: user.email, ok: true, catatan: id ? 'ubah kunci AI' : 'tambah kunci AI' });
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return { ok: true, kunci: ringkasKunci(db), jalur: jalurAi(db).length, pesan: id ? 'Kunci AI diperbarui.' : 'Kunci AI ditambahkan ke jalur fallback.' };
}

export async function hapusKunciAiAction({ id = '' } = {}) {
  await wajibAdmin();
  const db = getDb();
  const sebelum = (db.aiKunci || []).length;
  db.aiKunci = (db.aiKunci || []).filter((k) => k.id !== id);
  if (db.aiKunci.length === sebelum) return { ok: false, galat: 'Kunci tidak ditemukan.' };
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return { ok: true, kunci: ringkasKunci(db), jalur: jalurAi(db).length, pesan: 'Kunci AI dihapus dari daftar fallback.' };
}

export async function aktifKunciAiAction({ id = '', aktif = true } = {}) {
  await wajibAdmin();
  const db = getDb();
  const k = (db.aiKunci || []).find((x) => x.id === id);
  if (!k) return { ok: false, galat: 'Kunci tidak ditemukan.' };
  k.aktif = !!aktif;
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return { ok: true, kunci: ringkasKunci(db), jalur: jalurAi(db).length, pesan: aktif ? 'Kunci diaktifkan.' : 'Kunci dinonaktifkan.' };
}

export async function ujiKunciAiAction({ id = '' } = {}) {
  await wajibAdmin();
  const db = getDb();
  let konfig;
  let k = null;
  if (id === 'utama' || !id) {
    konfig = { ...konfigDari(db), aktif: true };
  } else {
    k = (db.aiKunci || []).find((x) => x.id === id);
    if (!k) return { ok: false, galat: 'Kunci tidak ditemukan.' };
    konfig = { ...konfigKunci(db, k), aktif: true };
  }
  const r = await ujiAi(konfig);
  if (k) {
    k.terakhir = now();
    k.statusTerakhir = r.ok ? `ok — ${r.model} (${r.ms} ms)` : String(r.galat || '').slice(0, 180);
    saveDb();
  }
  catatLogAi(db, {
    jenis: 'uji-kunci', penyedia: konfig.penyedia, model: konfig.model, penyediaUrl: konfig.baseUrl,
    pengguna: 'admin', ok: r.ok, catatan: r.ok ? `Uji kunci ${id || 'utama'} berhasil` : r.galat,
  });
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return r.ok
    ? { ok: true, model: r.model, ms: r.ms, token: r.token, jawaban: r.cuplikan, pesan: `Kunci ini bekerja (${r.model}, ${r.ms} ms).`, kunci: ringkasKunci(db) }
    : { ok: false, galat: r.galat, pesan: r.galat, kunci: ringkasKunci(db) };
}

// ---------- STATUS (untuk pita studio) --------------------------------------
export async function statusAiAction() {
  const user = await getCurrentUser();
  const db = getDb();
  const publik = konfigPublik(db);
  return { ok: true, masuk: !!user, publik, ringkas: user?.role === 'admin' ? ringkasPemakaian(db) : null };
}

// ---------- RAG: CARI REFERENSI NYATA ---------------------------------------
function proyekMilik(db, user, proyekId) {
  const p = (db.proyek || []).find((x) => x.id === proyekId);
  if (!p) return null;
  if (p.userId !== user.id && user.role !== 'admin') return null;
  return p;
}

export async function cariReferensiAiAction({ proyekId = '', kueri = '', sumber = ['crossref', 'openalex', 'doaj', 'semantic', 'sinta'] } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, galat: 'Belum masuk.' };
  if (!String(kueri).trim()) return { ok: false, galat: 'Tulis kata kunci pencarian dulu.' };
  const db = getDb();
  const p = proyekMilik(db, user, proyekId);
  if (!p) return { ok: false, galat: 'Proyek tidak ditemukan atau bukan milik Anda.' };

  const r = await cariSemua(kueri, { limit: 24, sumber });
  db.referensiProyek = db.referensiProyek || {};
  const lama = db.referensiProyek[proyekId] || [];
  const gabung = gabungReferensi([...r.hasil.map((x) => ({ ...x, sumber: x.sumber })), ...lama]);
  db.referensiProyek[proyekId] = gabung.slice(0, 60);
  catatLogAi(db, {
    jenis: 'rag', penyedia: 'RAG', model: 'crossref+semantic+sinta', pengguna: user.email,
    proyek: p.judul, ok: r.ok, catatan: r.ok ? `${r.hasil.length} hasil untuk "${kueri}"` : r.galat,
  });
  saveDb();
  return {
    ok: true,
    hasil: r.hasil,
    total: r.hasil.length,
    disimpan: db.referensiProyek[proyekId].length,
    galat: r.galat,
    catatan: r.ok ? '' : 'Sumber luar tidak terjangkau (offline). Referensi katalog replika tetap bisa dipakai.',
  };
}

export async function daftarReferensiAiAction({ proyekId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, galat: 'Belum masuk.', hasil: [] };
  const db = getDb();
  const p = proyekMilik(db, user, proyekId);
  if (!p) return { ok: false, galat: 'Proyek tidak ditemukan.', hasil: [] };
  return { ok: true, hasil: db.referensiProyek?.[proyekId] || [] };
}

export async function verifikasiReferensiAiAction({ proyekId = '', refId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, galat: 'Belum masuk.' };
  const db = getDb();
  const p = proyekMilik(db, user, proyekId);
  if (!p) return { ok: false, galat: 'Proyek tidak ditemukan.' };
  const daftar = db.referensiProyek?.[proyekId] || [];
  const ref = daftar.find((x) => x.id === refId);
  if (!ref) return { ok: false, galat: 'Referensi tidak ditemukan.' };
  const v = await verifikasiDoi(ref.doi);
  ref.terverifikasi = !!v.ok && v.ada;
  ref.verifikasi = { at: now(), catatan: v.galat || '', judulCrossref: v.judul || '' };
  saveDb();
  revalidatePath('/dashboard/admin/ai');
  return {
    ok: true,
    terverifikasi: ref.terverifikasi,
    galat: v.galat,
    pesan: ref.terverifikasi
      ? `DOI terverifikasi di Crossref: "${v.judul}" (${v.tahun}).`
      : v.galat || 'DOI tidak terverifikasi.',
  };
}

export async function hapusReferensiAiAction({ proyekId = '', refId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, galat: 'Belum masuk.' };
  const db = getDb();
  const p = proyekMilik(db, user, proyekId);
  if (!p) return { ok: false, galat: 'Proyek tidak ditemukan.' };
  db.referensiProyek = db.referensiProyek || {};
  db.referensiProyek[proyekId] = (db.referensiProyek[proyekId] || []).filter((x) => x.id !== refId);
  saveDb();
  return { ok: true, sisa: db.referensiProyek[proyekId].length };
}

// ---------- TULIS SUB-BAB DENGAN AI (non-streaming) --------------------------
export async function tulisAiAction({ proyekId = '', bab = 1, subId = '', arahan = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && (x.userId === user.id || user.role === 'admin'));
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const b = p.bab.find((x) => String(x.nomor) === String(bab));
  const s = b?.sub.find((x) => x.id === subId) || b?.sub.find((x) => x.status === 'kosong');
  if (!s) return { ok: false, error: 'Sub-bab tidak ditemukan.' };

  const konfig = konfigDari(db);
  if (!aiSiap(konfig)) return { ok: false, error: alasanBelumSiap(konfig), code: 'AI_BELUM_SIAP' };

  const babSudahDibayar = b.sub.some((x) => x.status !== 'kosong');
  const biaya = babSudahDibayar ? 0 : biayaBab(b.nomor);
  if (biaya > 0) {
    try { potongKredit(user.id, biaya, `Tulis AI ${b.judul} — ${s.judul}`); }
    catch (e) { return { ok: false, error: e.message, code: 'KREDIT_KURANG' }; }
  }
  const r = await tulisSubbabAi({ db, proyek: p, bab: b.nomor, sub: s.judul, arahan, pengguna: user.email, kredit: biaya });
  if (!r.ok) {
    if (biaya > 0) { const { refund } = await import('@/lib/kredit'); refund(user.id, biaya, 'AI gagal — kredit dikembalikan'); }
    saveDb();
    return { ok: false, error: r.galat, code: 'AI_GAGAL' };
  }
  s.konten = r.konten; s.status = 'draf'; s.dibuat = now(); s.sumber = 'ai';
  p.kreditTerpakai = (p.kreditTerpakai || 0) + biaya;
  p.diperbarui = now();
  const totalSub = p.bab.reduce((a, x) => a + x.sub.length, 0);
  p.progres = Math.round((p.bab.reduce((a, x) => a + x.sub.filter((y) => y.status !== 'kosong').length, 0) / totalSub) * 100);
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, konten: r.konten, biaya, subId: s.id, status: 'draf', kata: r.kata, paragraf: r.paragraf, model: r.model, referensi: r.referensi };
}

// ---------- TUGAS AI LAIN (per jenis prompt — lihat src/lib/prompt-mesin.js) --
// Dipakai panel alat bantu Studio: abstrak, kerangka, rumusan, hipotesis, tinjauan,
// analisis, kata kunci, parafrase, ringkas, daftar pustaka, asisten.
// Tugas "subbab" memakai tulisAiAction (menyimpan ke naskah + memotong kredit);
// tugas lain TIDAK menyimpan ke naskah dan gratis.
export async function tulisTugasAiAction({ proyekId = '', tugas = 'subbab', bab = 1, subId = '', arahan = '', data = {} } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && (x.userId === user.id || user.role === 'admin'));
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };

  const konfig = konfigDari(db);
  if (!aiSiap(konfig) && !jalurAi(db).length) return { ok: false, error: alasanBelumSiap(konfig), code: 'AI_BELUM_SIAP' };

  if (tugas === 'subbab') return tulisAiAction({ proyekId, bab, subId, arahan });

  const b = p.bab.find((x) => String(x.nomor) === String(bab)) || p.bab[0];
  const s = (subId ? b?.sub.find((x) => x.id === subId) : null) || b?.sub?.[0];
  const isiNaskah = tugas === 'abstrak'
    ? (b?.sub || []).filter((x) => x.konten).map((x) => String(x.konten).replace(/<[^>]*>/g, ' ')).join(' ').slice(0, 5000)
    : data.isi;

  const r = await tulisTugasAi({
    db, proyek: p, tugas, bab: b?.nomor || 1, sub: s?.judul || '', arahan,
    data: { ...data, isi: isiNaskah || data.isi },
    pengguna: user.email, kredit: 0,
  });
  if (!r.ok) return { ok: false, error: r.galat, code: 'AI_GAGAL' };
  saveDb();
  return { ok: true, tugas: r.tugas, nama: r.nama, konten: r.konten, kata: r.kata, paragraf: r.paragraf, model: r.model, referensi: r.referensi, ms: r.ms };
}

// Daftar jenis prompt (untuk panel alat bantu di Studio & halaman admin).
export async function daftarTugasAiAction() {
  return { ok: true, tugas: daftarTugasPrompt() };
}

// Pratinjau struktur prompt per jenis tugas (halaman admin /dashboard/admin/prompt).
export async function pratinjauPromptAiAction({ proyekId = '' } = {}) {
  await wajibAdmin();
  const db = getDb();
  const daftar = pratinjauPrompt(db, proyekId);
  const contoh = (db.proyek || []).map((p) => ({ id: p.id, judul: p.judul }));
  return { ok: true, daftar, proyek: contoh };
}

// ---------- DAFTAR PENYEDIA (untuk select di halaman admin) -------------------
export async function daftarPenyediaAiAction() {
  return { ok: true, penyedia: PENYEDIA, bawaan: AI_DEFAULT };
}

// Dipakai tombol kecil di studio: cek cepat, boleh dipanggil siapa pun yang masuk.
export async function periksaAiAction() {
  const user = await getCurrentUser();
  const db = getDb();
  const konfig = konfigDari(db);
  return { ok: aiSiap(konfig), alasan: alasanBelumSiap(konfig), penyedia: konfig.penyedia, model: konfig.model, admin: user?.role === 'admin' };
}
