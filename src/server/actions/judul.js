'use server';
import { revalidatePath } from 'next/cache';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { brainstorm, nilaiKelayakan, petakanNovelty, generateSubbab } from '@/lib/ai';
import { potongKredit, langgananAktif } from '@/lib/kredit';
import { biayaBab } from '@/lib/harga';
import { konfigDari, aiSiap } from '@/lib/ai-provider';
import { tulisSubbabAi } from '@/lib/ai-naskah';

export async function brainstormAction({ bidang = '', topik = '', jenjang = 'S1', jumlah = 5 } = {}) {
  const user = await getCurrentUser();
  const db = getDb();
  const pakai = db.brainstorm?.[user?.id] || 0;
  const gratis = pakai < 3;
  if (!gratis) {
    if (!user) return { ok: false, error: 'Kuota gratis habis. Masuk untuk memakai kredit.' };
    try { potongKredit(user.id, 1, `Brainstorming judul: ${topik.slice(0, 40)}`); }
    catch (e) { return { ok: false, error: e.message }; }
  }
  db.brainstorm = db.brainstorm || {};
  if (user) db.brainstorm[user.id] = pakai + 1;
  saveDb();
  return { ok: true, hasil: brainstorm({ bidang, topik, jenjang, jumlah }), gratis, sisaGratis: Math.max(0, 3 - (pakai + 1)) };
}

export async function nilaiKelayakanJudulAction({ judul = '', alasan = '' } = {}) {
  if (!String(judul).trim()) return { ok: false, error: 'Judul wajib diisi.' };
  return { ok: true, hasil: nilaiKelayakan(judul, alasan) };
}

export async function sarankanSubbabAction({ proyekId = '', bab = 1 } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const kerangka = {
    1: ['Latar Belakang', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan dan Definisi Operasional'],
    2: ['Landasan Teori', 'Variabel Penelitian', 'Studi Terdahulu', 'Kerangka Berpikir', 'Hipotesis'],
    3: ['Desain Penelitian', 'Populasi dan Sampel', 'Instrumen Penelitian', 'Uji Reliabilitas', 'Teknik Analisis Data'],
    4: ['Deskripsi Data', 'Uji Prasyarat', 'Uji Hipotesis', 'Pembahasan', 'Keterbatasan'],
    5: ['Kesimpulan', 'Implikasi', 'Saran'],
  };
  return { ok: true, saran: kerangka[Number(bab)] || kerangka[1] };
}

export async function petakanNoveltyAction({ abstrak = '', bidang = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  try { potongKredit(user.id, 1, 'Temukan Novelty'); } catch (e) { return { ok: false, error: e.message }; }
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, hasil: petakanNovelty(abstrak, bidang) };
}

export async function generateSubbabAction({ proyekId = '', bab = 1, subId = '', arahan = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const gerbang = langgananAktif(user.id);
  if (!gerbang.aktif && gerbang.langganan) {
    return {
      ok: false, code: 'LANGGANAN_BERAKHIR',
      error: `Masa langganan berakhir — ${gerbang.alasan} Ini bukan soal kredit. Sisa kreditmu tidak hilang dan bisa dipakai lagi setelah diperpanjang.`,
    };
  }
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const b = p.bab.find((x) => String(x.nomor) === String(bab));
  if (!b) return { ok: false, error: 'Bab tidak ditemukan.' };
  const s = subId ? b.sub.find((x) => x.id === subId) : b.sub.find((x) => x.status === 'kosong');
  if (!s) return { ok: false, error: 'Semua sub-bab pada bab ini sudah terisi.' };
  // Kredit dipotong SEKALI per bab — sub-bab berikutnya di bab yang sama GRATIS.
  const babSudahDibayar = b.sub.some((x) => x.status !== 'kosong');
  const biaya = babSudahDibayar ? 0 : biayaBab(b.nomor);
  if (biaya > 0) {
    try { potongKredit(user.id, biaya, `Generate ${b.judul} — ${s.judul}`); }
    catch (e) { return { ok: false, error: e.message, code: 'KREDIT_KURANG' }; }
  }
  // Mesin AI sungguhan (bila admin sudah mengaktifkan penyedia) — jatuh ke template
  // deterministik bila AI belum diatur atau gagal, supaya penulisan tidak pernah buntu.
  const konfig = konfigDari(db);
  let konten = '';
  let sumber = 'template';
  let infoAi = null;
  if (aiSiap(konfig)) {
    const r = await tulisSubbabAi({ db, proyek: p, bab: b.nomor, sub: s.judul, arahan, pengguna: user.email, kredit: biaya });
    if (r.ok) { konten = r.konten; sumber = 'ai'; infoAi = r; }
  }
  if (!konten) konten = generateSubbab({ proyek: p, bab: b.nomor, sub: s.judul, arahan });
  s.konten = konten;
  s.sumber = sumber;
  s.status = 'draf';
  s.dibuat = now();
  p.kreditTerpakai = (p.kreditTerpakai || 0) + biaya;
  const totalSub = p.bab.reduce((a, x) => a + x.sub.length, 0);
  const selesai = p.bab.reduce((a, x) => a + x.sub.filter((y) => y.status !== 'kosong').length, 0);
  p.progres = Math.round((selesai / totalSub) * 100);
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, konten, biaya, subId: s.id, status: 'draf', sumber, kata: infoAi?.kata || 0, model: infoAi?.model || '', referensi: infoAi?.referensi || 0 };
}