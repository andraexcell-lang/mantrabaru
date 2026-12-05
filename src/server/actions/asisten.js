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