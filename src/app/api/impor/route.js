import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getDb, saveDb, uid, now } from '@/lib/db';
import { ekstrakTeksDocx, ekstrakTeksPdf, susunProyek } from '@/lib/impor';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

const JENJANG = { Skripsi: 'S1', Tesis: 'S2', Disertasi: 'S3' };
const MAKS_BYTE = 15 * 1024 * 1024;

/* Impor Skripsi — baca berkas .docx/.pdf, petakan bab, buat proyek nyata. */
export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ ok: false, error: 'Perlu masuk.' }, { status: 401 });

  const form = await req.formData().catch(() => null);
  const berkas = form?.get('berkas');
  if (!berkas || typeof berkas === 'string') return NextResponse.json({ ok: false, error: 'Berkas .pdf/.docx belum dipilih.' }, { status: 400 });

  const nama = String(berkas.name || 'naskah.docx');
  const jenis = ['Skripsi', 'Tesis', 'Disertasi'].includes(String(form?.get('jenis'))) ? String(form.get('jenis')) : 'Skripsi';
  const metode = String(form?.get('metode') || 'Kuantitatif');
  const docx = /\.docx$/i.test(nama);
  const pdf = /\.pdf$/i.test(nama);
  if (!docx && !pdf) return NextResponse.json({ ok: false, error: 'Hanya berkas .docx atau .pdf yang diterima.' }, { status: 400 });
  if (Number(berkas.size || 0) > MAKS_BYTE) return NextResponse.json({ ok: false, error: 'Ukuran berkas melebihi 15 MB.' }, { status: 400 });

  const buf = Buffer.from(await berkas.arrayBuffer());

  let paras = [];
  const catatanBaca = [];
  try {
    if (docx) {
      paras = await ekstrakTeksDocx(buf);
    } else {
      paras = ekstrakTeksPdf(buf);
      catatanBaca.push('Pembacaan PDF bersifat perkiraan — unggah .docx untuk hasil terbaik.');
      if (!paras.length) return NextResponse.json({ ok: false, error: 'Teks PDF tidak terbaca (kemungkinan hasil pindai). Unggah .docx, bukan PDF hasil pindai.' }, { status: 400 });
    }
  } catch (e) {
    return NextResponse.json({ ok: false, error: e?.message || 'Berkas tidak dapat dibaca.' }, { status: 400 });
  }

  const jumlahKarakter = paras.reduce((n, p) => n + String(p.teks || '').length, 0);
  const hasil = susunProyek({ paras, uid });

  const totalSub = hasil.bab.flatMap((b) => b.sub);
  const progres = totalSub.length ? Math.round((totalSub.filter((s) => s.status !== 'kosong').length / totalSub.length) * 100) : 0;

  const p = {
    id: uid(''),
    userId: user.id,
    judul: hasil.judul || `Impor ${jenis}`,
    jenjang: JENJANG[jenis] || 'S1',
    jenis,
    metode,
    variabel: '',
    tahap: 'penuh',
    progres,
    kreditTerpakai: 0,
    nama: user.nama,
    nim: user.nim || '',
    kampus: user.universitas || '',
    jurusan: user.jurusan || '',
    fak: user.fakultas || '',
    kota: '',
    logo: '',
    gayaSitasi: 'APA 7th',
    tahun: 'Semua',
    referensiDari: 'all',
    sumberReferensi: [],
    dataAwal: '',
    dibuat: now(),
    diperbarui: now(),
    setelan: {
      penomoran: '1.1 / 1.1.1', barisStudi: 10, logoKampus: false, sitasi: 'APA 7',
      font: 'Times New Roman 12', spasi: 1.5, margin: '4-3-3-3 cm', kertas: 'A4',
    },
    bab: hasil.bab,
    impor: { namaBerkas: nama, at: now(), jumlahKarakter, catatan: [...catatanBaca, ...hasil.catatan] },
  };

  const db = getDb();
  db.proyek = db.proyek || [];
  db.proyek.unshift(p);
  db.impor = db.impor || [];
  db.impor.unshift({ id: 'imp' + Date.now(), userId: user.id, nama, jenis, metode, jumlahKarakter, at: now(), proyekId: p.id });
  db.impor = db.impor.slice(0, 50);
  saveDb();

  return NextResponse.json({ ok: true, proyekId: p.id, judul: p.judul, jumlahBab: hasil.jumlahBab, jumlahSub: hasil.jumlahSub, catatan: [...catatanBaca, ...hasil.catatan] });
}
