'use server';
import { revalidatePath } from 'next/cache';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { tanyaAsisten, parafraseHtml, jawabDosen } from '@/lib/ai';
import { potongKredit } from '@/lib/kredit';

export async function tanyaAsistenAction({ pesan = '', percakapanId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  let c = db.percakapan.find((x) => x.id === percakapanId && x.userId === user.id);
  if (!c) {
    c = { id: uid('c'), userId: user.id, judul: String(pesan).slice(0, 48) || 'Percakapan baru', dibuat: now(), pesan: [] };
    db.percakapan.unshift(c);
  }
  c.pesan.push({ role: 'user', teks: pesan, at: now() });
  const jawab = tanyaAsisten(pesan);
  c.pesan.push({ role: 'assistant', teks: jawab, at: now() });
  saveDb();
  revalidatePath('/dashboard/member/asisten');
  return { ok: true, jawab, percakapanId: c.id, judul: c.judul };
}

export async function parafraseAction({ teks = '', gaya = 'Akademik formal', tingkat = 'Sedang', potong = true } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  if (!String(teks).trim()) return { ok: false, error: 'Teks tidak boleh kosong.' };
  let biaya = 0;
  if (potong) {
    biaya = 1;
    try { potongKredit(user.id, biaya, 'Parafrase teks'); }
    catch (e) { return { ok: false, error: e.message }; }
  }
  const hasil = parafraseHtml(teks, gaya, tingkat);
  const db = getDb();
  db.events.unshift({ id: uid('ev'), jenis: 'parafrase', userId: user.id, at: now() });
  saveDb();
  return { ok: true, hasil, biaya, kata: String(teks).split(/\s+/).length };
}

export async function statusTarifParafraseAction() {
  return { ok: true, tarif: { perPermintaan: 1, mataUang: 'kredit', gratisPertama: true, catatan: '1 kredit per parafrase, maksimal 3.000 kata sekali proses.' } };
}

export async function daftarPercakapanAction() {
  const user = await getCurrentUser();
  if (!user) return { ok: false, hasil: [] };
  const db = getDb();
  return {
    ok: true,
    hasil: db.percakapan.filter((x) => x.userId === user.id).map((x) => ({ id: x.id, judul: x.judul, dibuat: x.dibuat, jumlah: x.pesan.length })),
  };
}

export async function ambilPercakapanAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const c = db.percakapan.find((x) => x.id === id && x.userId === user.id);
  if (!c) return { ok: false, error: 'Percakapan tidak ditemukan.' };
  return { ok: true, percakapan: c };
}

export async function simpanPercakapanAction({ id = '', judul = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const c = db.percakapan.find((x) => x.id === id && x.userId === user.id);
  if (!c) return { ok: false, error: 'Percakapan tidak ditemukan.' };
  c.judul = judul || c.judul;
  c.disimpan = now();
  saveDb();
  revalidatePath('/dashboard/member/asisten');
  return { ok: true };
}

export async function hapusPercakapanAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const i = db.percakapan.findIndex((x) => x.id === id && x.userId === user.id);
  if (i >= 0) db.percakapan.splice(i, 1);
  saveDb();
  revalidatePath('/dashboard/member/asisten');
  return { ok: true };
}

// === Panel Asisten apung (mirror live: AsistenPanel, modul 1982) ===
// Live memakai tanyaAsistenAction(pertanyaan, riwayat) -> { ok, jawaban, tautan[], chatId }.
// Replika: simpan ke percakapan yang sama dengan halaman /asisten agar riwayat menyatu.
const TAUTAN_ASISTEN = [
  { cocok: /kredit|saldo|paket|pembayaran|billing/i, tautan: [{ href: '/dashboard/member/billing', label: 'Paket & Billing' }] },
  { cocok: /pedoman|format kampus|aturan kampus/i, tautan: [{ href: '/dashboard/member/pedoman-kampus', label: 'Pedoman Kampus' }] },
  { cocok: /plagiasi|turnitin|similarity/i, tautan: [{ href: '/dashboard/member/turnitin', label: 'Cek Plagiasi' }] },
  { cocok: /referensi|sitasi|pustaka|daftar pustaka/i, tautan: [{ href: '/dashboard/member/verifikasi-referensi', label: 'Verifikasi Referensi' }] },
  { cocok: /bab|proyek|skripsi|tesis|disertasi|naskah/i, tautan: [{ href: '/dashboard/member/proyek', label: 'Proyek Saya' }] },
];

export async function tanyaAsistenPanelAction(pesan = '', riwayat = []) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'AUTH' };
  const teks = String(pesan).trim();
  if (teks.length < 3) return { ok: false, error: 'PENDEK' };
  const db = getDb();
  let c = db.percakapan.find((x) => x.userId === user.id && x.id === (riwayat.at(-1)?.percakapanId || ''));
  if (!c) {
    c = { id: uid('c'), userId: user.id, judul: teks.slice(0, 48) || 'Percakapan baru', dibuat: now(), pesan: [] };
    db.percakapan.unshift(c);
  }
  c.pesan.push({ role: 'user', teks, at: now() });
  const jawaban = tanyaAsisten(teks);
  c.pesan.push({ role: 'assistant', teks: jawaban, at: now() });
  const tautan = TAUTAN_ASISTEN.find((t) => t.cocok.test(teks))?.tautan || [];
  saveDb();
  revalidatePath('/dashboard/member/asisten');
  return { ok: true, jawaban, tautan, chatId: c.id };
}

export async function nilaiAsistenAction(chatId = '', berguna = true) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'AUTH' };
  const db = getDb();
  if (!Array.isArray(db.asistenNilai)) db.asistenNilai = [];
  db.asistenNilai.unshift({ id: uid('an'), userId: user.id, chatId, berguna: !!berguna, at: now() });
  saveDb();
  return { ok: true };
}

export async function kirimKeluhanAction(kategori = 'lainnya', pesan = '') {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'AUTH' };
  const teks = String(pesan).trim();
  if (teks.length < 10) return { ok: false, error: 'PENDEK' };
  const db = getDb();
  if (!Array.isArray(db.keluhan)) db.keluhan = [];
  const terakhir = db.keluhan.filter((k) => k.userId === user.id && Date.now() - new Date(k.at).getTime() < 6 * 3600 * 1000);
  if (terakhir.length >= 5) return { ok: false, error: 'RATE_LIMIT' };
  const nomor = 1000 + db.keluhan.length + 1;
  db.keluhan.unshift({ id: uid('kl'), userId: user.id, kategori, pesan: teks, nomor, at: now() });
  saveDb();
  return { ok: true, tiket: String(nomor) };
}

export async function tanyaDosenAction({ pertanyaan = '', persona = 'Metodologi (tegas)' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  if (!String(pertanyaan).trim()) return { ok: false, error: 'Pertanyaan wajib diisi.' };
  try { potongKredit(user.id, 1, 'Tanya Dosen AI'); } catch (e) { return { ok: false, error: e.message }; }
  const db = getDb();
  db.konsultasi.unshift({ id: uid('k'), userId: user.id, pertanyaan, persona, at: now() });
  saveDb();
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, jawab: jawabDosen({ pertanyaan, persona }) };
}