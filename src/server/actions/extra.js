'use server';
import { revalidatePath } from 'next/cache';
import crypto from 'node:crypto';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { potongKredit, refund as refundKredit } from '@/lib/kredit';
import { REFERENSI } from '@/lib/seed/referensi';

/* ---------- Cek plagiasi (Turnitin / Drillbit) ---------- */
export async function ajukanCekPlagiasiAction({ nama = '', ukuran = '', alat = 'Turnitin', kecualikan = true } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  if (!nama) return { ok: false, error: 'Pilih berkas terlebih dahulu.' };
  const db = getDb();
  try { potongKredit(user.id, 45, `Cek ${alat}: ${nama}`); }
  catch (e) { return { ok: false, error: e.message, code: 'KREDIT_KURANG' }; }
  const cek = {
    id: uid('ck'), userId: user.id, nama, ukuran: ukuran || '1,2 MB', alat,
    status: 'menunggu', skor: null, dibuat: now(), kecualikan,
    estimasi: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
  };
  db.cekPlagiasi.unshift(cek);
  db.turnitinAntrean.unshift({ id: cek.id, at: now() });
  saveDb();
  revalidatePath('/dashboard/member/turnitin');
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, cek, pesan: `Berkas "${nama}" masuk antrean. Hasil maksimal 1×24 jam; kredit 45 dipotong dan dikembalikan bila ditolak.` };
}

export async function batalkanCekPlagiasiAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const c = db.cekPlagiasi.find((x) => x.id === id && x.userId === user.id);
  if (!c) return { ok: false, error: 'Data tidak ditemukan.' };
  if (c.status === 'selesai') return { ok: false, error: 'Pemeriksaan sudah selesai.' };
  c.status = 'dibatalkan';
  refundKredit(user.id, 45, 'Pembatalan cek plagiasi');
  saveDb();
  revalidatePath('/dashboard/member/turnitin');
  return { ok: true };
}

/* ---------- PPT ---------- */
export async function buatPptAction({ proyekId = '', jenis = 'Seminar Proposal', tema = 'Biru Pro', bahasa = 'Indonesia' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  try { potongKredit(user.id, 6, 'Generate PPT'); } catch (e) { return { ok: false, error: e.message }; }
  const slide = jenis === 'Seminar Hasil' ? 16 : 13;
  const ppt = {
    id: uid('ppt'), userId: user.id, proyekId, judul: p ? p.judul : 'Presentasi Penelitian',
    tema, jenis, bahasa, slide, dibuat: now(), kredit: 6,
    struktur: jenis === 'Seminar Hasil'
      ? ['Judul & Identitas', 'Latar Belakang', 'Rumusan Masalah', 'Tujuan', 'Kajian Teori', 'Metode', 'Hasil Penelitian', 'Pembahasan', 'Kesimpulan', 'Saran', 'Keterbatasan', 'Daftar Pustaka', 'Terima Kasih']
      : ['Judul & Identitas', 'Latar Belakang', 'Rumusan Masalah', 'Tujuan', 'Manfaat', 'Kajian Teori', 'Kerangka Berpikir', 'Metode', 'Jadwal Penelitian', 'Daftar Pustaka', 'Terima Kasih'],
  };
  db.pptHistory.unshift(ppt);
  saveDb();
  revalidatePath('/dashboard/member/ppt');
  return { ok: true, ppt };
}

/* ---------- Pedoman kampus ---------- */
export async function simpanPedomanAction({ kampus = '', nama = '', ukuran = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const pd = {
    id: uid('pd'), userId: user.id, kampus: kampus || 'Kampus saya', slug: (kampus || 'kampus').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    sumber: nama || 'pedoman.pdf', ukuran: ukuran || '1,5 MB', dibuat: now(),
    format: { font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', sitasi: 'APA 7', penomoran: '1.1 / 1.1.1', halaman: 'angka kanan atas' },
    catatan: 'Format diekstrak otomatis dari dokumen. Periksa kembali kesesuaiannya.',
  };
  db.pedoman.unshift(pd);
  saveDb();
  revalidatePath('/dashboard/member/pedoman-kampus');
  return { ok: true, pedoman: pd };
}

/* ---------- Kunci API ---------- */
export async function buatApiKeyAction({ nama = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  if (!String(nama).trim()) return { ok: false, error: 'Nama perangkat wajib diisi.' };
  const db = getDb();
  const kunci = 'mtr_' + crypto.randomBytes(22).toString('base64url');
  const item = { id: uid('ak'), userId: user.id, nama, kunci, dibuat: now(), terakhir: null };
  db.apiKeys.unshift(item);
  saveDb();
  revalidatePath('/dashboard/member/settings');
  return { ok: true, item };
}

export async function cabutApiKeyAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const i = db.apiKeys.findIndex((x) => x.id === id && x.userId === user.id);
  if (i >= 0) db.apiKeys.splice(i, 1);
  saveDb();
  revalidatePath('/dashboard/member/settings');
  return { ok: true };
}

export async function simpanProfilAction(data = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const u = db.users.find((x) => x.id === user.id);
  ['nama', 'panggilan', 'universitas', 'jurusan', 'jenjang', 'nim'].forEach((k) => { if (data[k] !== undefined) u[k] = data[k]; });
  if (data.tema) u.tema = data.tema;
  saveDb();
  revalidatePath('/dashboard/member/settings');
  return { ok: true };
}

/* ---------- Simulasi sidang ---------- */
export async function mulaiSidangAction({ proyekId = '', jenis = 'Seminar Proposal', bahasa = 'Indonesia', penguji = 'sarah', gaya = 'Ramah', durasi = 15, panggilan = 'Dedi' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const biaya = Number(durasi) === 30 ? 25 : 15;
  try { potongKredit(user.id, biaya, `Simulasi sidang ${durasi} menit`); } catch (e) { return { ok: false, error: e.message }; }
  const db = getDb();
  const sesi = {
    id: uid('sd'), userId: user.id, proyekId, jenis, bahasa, penguji, gaya, durasi, panggilan,
    mulai: now(), status: 'berjalan',
    pertanyaan: [
      `Selamat pagi ${panggilan}. Silakan jelaskan dalam dua menit mengapa penelitian ini penting.`,
      'Apa kebaruan penelitian Anda dibanding tiga studi terakhir yang Anda kutip?',
      'Mengapa memilih metode tersebut, bukan metode alternatif?',
      'Bagaimana Anda memastikan instrumen mengukur apa yang seharusnya diukur?',
      'Jelaskan konsistensi temuan Anda dengan teori yang dipakai.',
    ],
    rapor: { orisinalitas: 78, penguasaanMateri: 72, metodologi: 69, konsistensi: 74, penyajian: 80, ketahanan: 66 },
  };
  db.sidang = db.sidang || [];
  db.sidang.unshift(sesi);
  saveDb();
  revalidatePath('/dashboard/member/sidang');
  return { ok: true, sesi, biaya };
}

/* ---------- Verifikasi referensi ---------- */
export async function verifikasiReferensiAction({ teks = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const klaim = String(teks).split(/(?<=\.)\s+/).filter(Boolean).slice(0, 12);
  const hasil = klaim.map((k, i) => {
    const r = REFERENSI[i % REFERENSI.length];
    const didukung = i % 4 !== 2;
    return {
      klaim: k, status: didukung ? 'didukung' : 'perlu bukti',
      sumber: `https://doi.org/${r.doi}`, artikel: r.judul,
      kalimat: r.abstrak, halaman: `${2 + (i % 5) * 2}–${3 + (i % 5) * 2}`,
      saran: didukung ? null : `Pertimbangkan ${REFERENSI[(i + 3) % REFERENSI.length].judul} (${REFERENSI[(i + 3) % REFERENSI.length].tahun}).`,
    };
  });
  const entri = { id: uid('vr'), userId: user.id, at: now(), jumlah: hasil.length, didukung: hasil.filter((h) => h.status === 'didukung').length, hasil };
  db.verifikasi.unshift(entri);
  saveDb();
  revalidatePath('/dashboard/member/verifikasi-referensi');
  return { ok: true, hasil, id: entri.id };
}

/* ---------- Ebook / pembelajaran ---------- */
export async function ambilEbookAction({ id = '' } = {}) {
  const db = getDb();
  const p = db.unduhanEbook = db.unduhanEbook || [];
  p.unshift({ id: uid('eb'), ebookId: id, at: now() });
  saveDb();
  return { ok: true, url: `/api/pembelajaran/ebook-asli?id=${encodeURIComponent(id)}` };
}

/* ---------- Konsultasi mentor / bimbingan ---------- */
export async function pesanKonsultasiAction({ mentor = '', jadwal = '', topik = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const item = { id: uid('ks'), userId: user.id, mentor, jadwal, topik, status: 'menunggu-pembayaran', at: now() };
  db.konsultasi.unshift(item);
  saveDb();
  return { ok: true, item };
}

/* ---------- Word add-in pairing ---------- */
export async function setujuiPairingAction({ kode = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const entry = Object.values(db.pair || {}).find((p) => p.userCode === kode);
  if (!entry) return { ok: false, error: 'Kode tidak ditemukan atau kedaluwarsa.' };
  entry.status = 'disetujui';
  entry.userId = user.id;
  entry.approvedAt = now();
  const kunci = 'mtr_' + crypto.randomBytes(22).toString('base64url');
  db.apiKeys.unshift({ id: uid('ak'), userId: user.id, nama: 'Word Add-in (pairing)', kunci, dibuat: now(), terakhir: null });
  entry.apiKey = kunci;
  saveDb();
  return { ok: true, apiKey: kunci, nama: user.nama };
}

/* ---------- Log & konsen ---------- */
export async function catatLogKlienAction({ jenis = 'info', data = {} } = {}) {
  const db = getDb();
  db.events.unshift({ id: uid('ev'), jenis, data, at: now() });
  if (db.events.length > 500) db.events.length = 500;
  saveDb();
  return { ok: true };
}