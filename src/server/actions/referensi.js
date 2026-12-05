'use server';
import { revalidatePath } from 'next/cache';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { cariReferensi } from '@/lib/refsearch';
import { REFERENSI } from '@/lib/seed/referensi';

export async function searchJournalsPublicAction({ kataKunci = '', tahun = 'Semua', indeks = 'Semua', bahasa = 'Semua' } = {}) {
  return { ok: true, hasil: cariReferensi({ kataKunci, tahun, indeks, bahasa }), total: REFERENSI.length };
}

export async function searchJournalsAction(input = {}) {
  const hasil = cariReferensi(input);
  const db = getDb();
  db.events.unshift({ id: uid('ev'), jenis: 'cari_artikel', q: input.kataKunci, at: now() });
  saveDb();
  return { ok: true, hasil, total: hasil.length };
}

export async function bacaRefDoiAction({ doi = '' } = {}) {
  const r = REFERENSI.find((x) => x.doi === String(doi).trim());
  if (!r) return { ok: false, error: 'DOI tidak ditemukan pada kolam referensi.' };
  return { ok: true, referensi: r };
}

export async function cariKolamArtikelAction({ q = '' } = {}) {
  return { ok: true, hasil: cariReferensi({ kataKunci: q }) };
}

// --- Referensi tersimpan / unggahan ---
export async function simpanRefUnggahanAction({ referensiId = '', catatan = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const ref = REFERENSI.find((r) => r.id === referensiId);
  if (!ref) return { ok: false, error: 'Referensi tidak ditemukan.' };
  const db = getDb();
  db.referensiTersimpan = db.referensiTersimpan || [];
  if (db.referensiTersimpan.some((x) => x.userId === user.id && x.refId === referensiId)) {
    return { ok: true, sudahAda: true };
  }
  db.referensiTersimpan.push({ id: uid('ref'), userId: user.id, refId: referensiId, catatan, at: now(), ref });
  saveDb();
  revalidatePath('/dashboard/member/citation');
  return { ok: true, total: db.referensiTersimpan.filter((x) => x.userId === user.id).length };
}

export async function daftarReferensiTersimpanUnggahanAction() {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.', hasil: [] };
  const db = getDb();
  const hasil = (db.referensiTersimpan || []).filter((x) => x.userId === user.id);
  return { ok: true, hasil };
}

export async function daftarRefUnggahanAction() {
  const user = await getCurrentUser();
  if (!user) return { ok: false, hasil: [] };
  const db = getDb();
  return { ok: true, hasil: (db.refUnggahan || []).filter((x) => x.userId === user.id) };
}

export async function ubahRefUnggahanAction({ id = '', catatan = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const item = (db.refUnggahan || []).find((x) => x.id === id && x.userId === user.id);
  if (!item) return { ok: false, error: 'Data tidak ditemukan.' };
  item.catatan = catatan;
  item.diubah = now();
  saveDb();
  return { ok: true };
}

export async function hapusRefUnggahanAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const arr = db.refUnggahan || [];
  const i = arr.findIndex((x) => x.id === id && x.userId === user.id);
  if (i >= 0) arr.splice(i, 1);
  db.referensiTersimpan = (db.referensiTersimpan || []).filter((x) => !(x.id === id && x.userId === user.id));
  saveDb();
  revalidatePath('/dashboard/member/citation');
  return { ok: true };
}

export async function imporDaftarReferensiUnggahanAction({ daftar = '', format = 'Daftar DOI' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const teks = String(daftar);
  const doiList = teks.match(/10\.\d{4,9}\/[^\s,;"']+/g) || [];
  const db = getDb();
  db.refUnggahan = db.refUnggahan || [];
  let masuk = 0;
  doiList.forEach((d) => {
    const ref = REFERENSI.find((r) => r.doi === d) || {
      id: 'imp-' + d, judul: 'Artikel dengan DOI ' + d, penulis: 'Tidak diketahui', jurnal: '-', tahun: new Date().getFullYear(),
      doi: d, indeks: 'Belum terverifikasi', kuartil: '-', sitasi: 0, abstrak: '', kataKunci: [],
    };
    if (!db.refUnggahan.some((x) => x.userId === user.id && x.ref.doi === d)) {
      db.refUnggahan.push({ id: uid('ru'), userId: user.id, ref, format, at: now(), catatan: '' });
      masuk++;
    }
  });
  saveDb();
  revalidatePath('/dashboard/member/impor');
  return { ok: true, masuk, total: doiList.length, format };
}

export async function sitirUnggahanWajibAction({ id = '', gaya = 'APA 7' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const item = (db.refUnggahan || []).find((x) => x.id === id && x.userId === user.id);
  const r = item?.ref || REFERENSI.find((x) => x.id === id);
  if (!r) return { ok: false, error: 'Referensi tidak ditemukan.' };
  const sitasi = gaya === 'IEEE'
    ? `[1] ${r.penulis}, "${r.judul}," ${r.jurnal}, ${r.tahun}.`
    : `${r.penulis} (${r.tahun}). ${r.judul}. ${r.jurnal}. https://doi.org/${r.doi}`;
  return { ok: true, sitasi, dalamTeks: `(${r.penulis.split(',')[0]}, ${r.tahun})` };
}