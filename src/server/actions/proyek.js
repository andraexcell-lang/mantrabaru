'use server';
import { revalidatePath } from 'next/cache';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { potongKredit, langgananAktif } from '@/lib/kredit';
import { biayaBab } from '@/lib/harga';
import { generateSubbab } from '@/lib/ai';
import { konfigDari, aiSiap } from '@/lib/ai-provider';
import { tulisSubbabAi } from '@/lib/ai-naskah';

// Struktur bab live: Bab I 7 sub-bab, Bab II–IV 5, Bab V 3, Lampiran.
// Catatan: berkas ini 'use server' — hanya boleh mengekspor fungsi async, jadi ini TIDAK diekspor.
const BAB_STANDAR = [
  { nomor: 1, judul: 'Pendahuluan', subs: ['Latar Belakang', 'Identifikasi Masalah', 'Rumusan Masalah', 'Tujuan Penelitian', 'Manfaat Penelitian', 'Batasan Masalah', 'Sistematika Penulisan'] },
  { nomor: 2, judul: 'Tinjauan Pustaka', subs: ['Landasan Teori', 'Kajian Variabel', 'Penelitian Terdahulu', 'Kerangka Berpikir', 'Hipotesis Penelitian'] },
  { nomor: 3, judul: 'Metodologi', subs: ['Jenis dan Pendekatan Penelitian', 'Populasi dan Sampel', 'Teknik Pengumpulan Data', 'Instrumen Penelitian', 'Teknik Analisis Data'] },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', subs: ['Deskripsi Data', 'Uji Prasyarat Analisis', 'Uji Hipotesis', 'Pembahasan'] },
  { nomor: 5, judul: 'Penutup', subs: ['Kesimpulan', 'Saran'] },
];

function jumlahBabTahap(tahap) {
  return tahap === 'pra-proposal' ? 1 : tahap === 'proposal' ? 3 : 5;
}

// Dipakai komponen yang perlu daftar proyek milik pengguna (mis. "Ambil dari Proyek" di Penulisan AI
// dan daftar nyata di Dashboard). Mengembalikan ringkasan + info metode/jenis/progres.
export async function daftarProyekRingkasAction() {
  const user = await getCurrentUser();
  if (!user) return { ok: false, hasil: [] };
  const db = getDb();
  return {
    ok: true,
    hasil: db.proyek.filter((p) => p.userId === user.id).map((p) => {
      const sub = (p.bab || []).flatMap((b) => b.sub || []);
      const subIsi = sub.filter((s) => s.status && s.status !== 'kosong').length;
      return {
        id: p.id, judul: p.judul, jenjang: p.jenjang, jenis: p.jenis || 'Skripsi',
        metode: p.metode || '', progres: p.progres || 0,
        jumlahSub: sub.length, subIsi,
        dibuat: p.dibuat || '', diperbarui: p.diperbarui || '',
      };
    }),
  };
}

export async function buatProyekAction(data = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const tahap = ['pra-proposal', 'proposal', 'penuh'].includes(data.tahap) ? data.tahap : 'penuh';
  const p = {
    id: uid(''), userId: user.id,
    judul: data.judul || 'Proyek tanpa judul', jenjang: data.jenjang || 'S1', jenis: data.jenis || 'Skripsi',
    metode: data.metode || 'Kuantitatif', variabel: data.variabel || '',
    tahap, progres: 0, kreditTerpakai: 0,
    nama: data.nama || user.nama, nim: data.nim || user.nim || '',
    kampus: data.kampus || user.universitas, jurusan: data.jur || user.jurusan,
    fak: data.fak || user.fakultas || '', kota: data.kota || '',
    logo: data.logo || '',
    gayaSitasi: data.gayaSitasi || 'APA 7th',
    tahun: data.tahun || 'Semua', referensiDari: data.referensiDari || 'all',
    sumberReferensi: data.sumberReferensi || [], dataAwal: data.dataAwal || '',
    dibuat: now(), diperbarui: now(),
    setelan: {
      penomoran: '1.1 / 1.1.1', barisStudi: 10, logoKampus: !!data.logo, sitasi: data.gayaSitasi || 'APA 7',
      font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', kertas: 'A4',
    },
    bab: [],
  };
  const dipakai = BAB_STANDAR.slice(0, jumlahBabTahap(tahap));
  p.bab = dipakai.map((b) => ({
    id: 'bab-' + b.nomor, nomor: b.nomor, judul: b.judul, kredit: biayaBab(b.nomor),
    sub: b.subs.map((s) => ({
      id: uid('sb'), judul: `${b.nomor}.${b.subs.indexOf(s) + 1} ${s}`,
      status: 'kosong', kredit: biayaBab(b.nomor), konten: '',
    })),
  }));
  db.proyek.unshift(p);
  saveDb();
  revalidatePath('/dashboard/member/proyek');
  return { ok: true, proyekId: p.id };
}

export async function hapusProyekAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  db.sampah = db.sampah || [];
  const i = db.proyek.findIndex((x) => x.id === id && x.userId === user.id);
  if (i < 0) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const [p] = db.proyek.splice(i, 1);
  p.dihapus = now();
  db.sampah.unshift(p);
  saveDb();
  revalidatePath('/dashboard/member/proyek');
  return { ok: true, pesan: `"${p.judul}" dipindahkan ke sampah. Dapat dipulihkan 30 hari.` };
}

export async function pulihkanProyekAction({ id = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const i = (db.sampah || []).findIndex((x) => x.id === id && x.userId === user.id);
  if (i < 0) return { ok: false, error: 'Tidak ada di sampah.' };
  const [p] = db.sampah.splice(i, 1);
  delete p.dihapus;
  db.proyek.unshift(p);
  saveDb();
  revalidatePath('/dashboard/member/proyek');
  return { ok: true };
}

export async function tambahSubbabAction({ proyekId = '', bab = 1, judul = '', arahan = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const b = p.bab.find((x) => String(x.nomor) === String(bab));
  if (!b) return { ok: false, error: 'Bab tidak ditemukan.' };
  const baru = { id: uid('sb'), judul: judul || `Sub-bab baru ${b.sub.length + 1}`, status: 'kosong', kredit: biayaBab(b.nomor), konten: '' };
  b.sub.push(baru);
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  return { ok: true, sub: baru };
}

export async function ubahStatusSubbabAction({ proyekId = '', bab = 1, subId = '', status = 'diterima' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const b = p.bab.find((x) => String(x.nomor) === String(bab));
  const s = b?.sub.find((x) => x.id === subId);
  if (!s) return { ok: false, error: 'Sub-bab tidak ditemukan.' };
  s.status = status;
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  return { ok: true, status };
}

export async function simpanSetelanNaskahAction({ proyekId = '', setelan = {} } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  p.setelan = { ...p.setelan, ...setelan };
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  return { ok: true, setelan: p.setelan };
}

function ringkasHtml(html = '') {
  return String(html)
    .split(/<\/p>/i)
    .map((seg) => {
      const t = seg.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      if (!t) return '';
      const first = t.split(/(?<=[.!?])\s/)[0];
      return `<p>${first}</p>`;
    })
    .join('');
}

function perkayaHtml(html = '', p = {}) {
  const tambahan =
    `<p>Penelaahan lebih lanjut menunjukkan bahwa ${p.variabel || 'variabel penelitian'} perlu dibaca dalam konteks ${p.kampus || 'lokasi penelitian'} agar temuan tidak digeneralisasi secara berlebihan (Hidayat & Rahmawati, 2024).</p>` +
    `<p>Argumen pada bagian ini dapat diperkuat melalui pembandingan temuan lintas instansi, penelusuran literatur lima tahun terakhir, serta keterkaitan dengan teori yang telah dipaparkan pada bab sebelumnya (Nuraini, 2025).</p>`;
  return String(html || '') + tambahan;
}

export async function aksiNaskahAction({ proyekId = '', bab = 1, subId = '', mode = 'perkaya' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  if (!p) return { ok: false, error: 'Proyek tidak ditemukan.' };
  const b = p.bab.find((x) => String(x.nomor) === String(bab));
  const s = b?.sub.find((x) => x.id === subId);
  if (!s) return { ok: false, error: 'Sub-bab tidak ditemukan.' };
  if (!s.konten) return { ok: false, error: 'Belum ada isi untuk diolah. Generate dulu.' };
  if (mode === 'ringkas') s.konten = ringkasHtml(s.konten);
  else s.konten = perkayaHtml(s.konten, p);
  s.status = s.status === 'diterima' ? 'revisi' : (s.status || 'draf');
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  return { ok: true, konten: s.konten, status: s.status };
}

export async function generateBabAction({ proyekId = '', bab = 1, arahan = '' } = {}) {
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
  const targets = b.sub.filter((s) => s.status !== 'diterima');
  if (!targets.length) return { ok: false, error: 'Semua sub-bab pada bab ini sudah diterima.' };
  const biayaTotal = biayaBab(b.nomor);
  try { potongKredit(user.id, biayaTotal, `Generate ulang Bab ${b.nomor}`); }
  catch (e) { return { ok: false, error: e.message, code: 'KREDIT_KURANG' }; }
  const konfig = konfigDari(db);
  const pakaiAi = aiSiap(konfig);
  let jumlahAi = 0;
  for (const s of targets) {
    let konten = '';
    if (pakaiAi) {
      const r = await tulisSubbabAi({ db, proyek: p, bab: b.nomor, sub: s.judul, arahan, pengguna: user.email, kredit: 0 });
      if (r.ok) { konten = r.konten; s.sumber = 'ai'; jumlahAi += 1; }
    }
    if (!konten) { konten = generateSubbab({ proyek: p, bab: b.nomor, sub: s.judul, arahan }); s.sumber = 'template'; }
    s.konten = konten;
    s.status = 'draf';
    s.dibuat = now();
  }
  p.kreditTerpakai = (p.kreditTerpakai || 0) + biayaTotal;
  const totalSub = p.bab.reduce((a, x) => a + x.sub.length, 0);
  const selesai = p.bab.reduce((a, x) => a + x.sub.filter((y) => y.status !== 'kosong').length, 0);
  p.progres = Math.round((selesai / totalSub) * 100);
  p.diperbarui = now();
  saveDb();
  revalidatePath(`/dashboard/member/studio/${proyekId}`);
  revalidatePath('/dashboard/member/kredit');
  return { ok: true, biaya: biayaTotal, jumlah: targets.length, mesin: jumlahAi ? 'ai' : 'template', jumlahAi };
}

export async function simpanKontenSubbabAction({ proyekId = '', bab = 1, subId = '', konten = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && x.userId === user.id);
  const b = p?.bab.find((x) => String(x.nomor) === String(bab));
  const s = b?.sub.find((x) => x.id === subId);
  if (!s) return { ok: false, error: 'Sub-bab tidak ditemukan.' };
  s.konten = konten;
  p.diperbarui = now();
  saveDb();
  return { ok: true };
}