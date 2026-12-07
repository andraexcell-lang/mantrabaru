'use client';
import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { buatProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { METODE, GAYA_SITASI, TAHUN_MIN, TAHAP, rincianKredit, biayaBab } from '@/lib/harga';
import { analisisJudul } from '@/lib/judul';

// Jenis penelitian persis opsi live (Skripsi (S1) / Tesis (S2) / Disertasi (S3)).
const JENIS = ['Skripsi (S1)', 'Tesis (S2)', 'Disertasi (S3)'];
const BAB_BAKU = ['Bab I Pendahuluan', 'Bab II Tinjauan Pustaka', 'Bab III Metodologi', 'Bab IV Hasil Penelitian dan Pembahasan', 'Bab V Penutup'];
const JENIS_INTI = ['Skripsi', 'Tesis', 'Disertasi'];

// Keterangan singkat tiap opsi metode, seperti yang tampil di live.
const KET_METODE = {
  'Kuantitatif — Data Sekunder (BPS, deret waktu, arsip)': 'BPS, deret waktu, arsip',
  'Studi Pustaka (Library Research)': 'Library Research',
  'PTK (Penelitian Tindakan Kelas)': 'Penelitian Tindakan Kelas',
  'Eksperimen / Rekayasa (dataset, alat, laboratorium)': 'dataset, alat, laboratorium',
};

function Nomor({ n }) {
  return <span className="mr-2 inline-grid h-5 w-5 place-items-center rounded-full bg-brand-blue text-[11px] font-bold text-white align-middle">{n}</span>;
}

export default function ProyekBaruForm({ user, kreditSaldo = 0 }) {
  const [f, setF] = useState({
    judul: '',
    jenis: 'Skripsi (S1)', jenjang: user?.jenjang || 'S1', metode: 'Kuantitatif',
    tahap: 'penuh', strukturBaku: true,
    nama: user?.nama || '', nim: user?.nim || '',
    kampus: user?.universitas || '', jur: user?.jurusan || '', fak: user?.fakultas || '', logo: '',
    gayaSitasi: 'APA 7th', dataAwal: '', artikel: [],
    tahun: 'Semua', referensiDari: 'all', bahasa: 'id', fenomena: true,
  });
  const [muat, setMuat] = useState(false);
  const fileLogo = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const analisis = useMemo(() => analisisJudul(f.judul), [f.judul]);
  const est = useMemo(() => rincianKredit({ tahap: f.tahap, withLampiran: true }), [f.tahap]);
  const jenisInti = JENIS_INTI.find((j) => f.jenis.startsWith(j)) || 'Skripsi';

  function pilihLogo(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast('Ukuran logo maksimal 2MB.', 'error'); e.target.value = ''; return; }
    setF({ ...f, logo: file.name });
  }
  function unggahArtikel(e) {
    const files = Array.from(e.target.files || []).slice(0, 20);
    setF({ ...f, artikel: files.map((x) => x.name) });
  }
  function pakaiTerakhir() {
    setF({ ...f, nama: user?.nama || f.nama, nim: user?.nim || f.nim, kampus: user?.universitas || f.kampus, jur: user?.jurusan || f.jur, fak: user?.fakultas || f.fak });
    toast('Data identitas terakhir dipakai.', 'ok');
  }

  async function submit(e) {
    e.preventDefault();
    if (!f.judul.trim()) { toast('Isi judul penelitian dulu.', 'error'); return; }
    if (!f.kampus.trim()) { toast('Isi nama kampus dulu.', 'error'); return; }
    setMuat(true);
    const r = await buatProyekAction({ ...f, jenis: jenisInti, variabel: analisis.judul });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal membuat proyek.', 'error'); return; }
    toast('Proyek dibuat! Memulai generate…', 'ok');
    window.location.href = `/dashboard/member/studio/${r.proyekId}`;
  }

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      {/* ============ KOLOM FORM ============ */}
      <div className="space-y-5">
        {/* ---------- BAGIAN 1 ---------- */}
        <section className="card-pad space-y-4">
          <header className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">1</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-fg">Bagian 1 dari 4</p>
          </header>
          <h2 className="h-title text-lg">Judul &amp; penelitian</h2>

          <div className="border-t border-line pt-3">
            <label htmlFor="judul" className="label"><Nomor n={1} />Judul penelitian <span className="text-red-500">*</span></label>
            <p className="muted mb-2 text-xs">Dipakai di sampul dan di seluruh naskah.</p>
            <textarea id="judul" rows={3} className="field" placeholder="Pengaruh ... dan ... terhadap ... melalui ..." value={f.judul} onChange={set('judul')} />
            <div className="mt-1 flex flex-wrap items-center justify-between gap-1">
              <Link href="/dashboard/member/brainstorming" className="text-xs font-semibold text-brand-blue">Belum punya judul?</Link>
              {f.judul.trim() && <span className="muted text-xs">{analisis.jumlahKata} kata · {analisis.variabel.map((v) => v.kode).join(', ')}</span>}
            </div>
            {f.judul.trim() && (
              <div className="mt-2 rounded-xl border border-line bg-surface p-3 text-xs dark:bg-slate-800/50">
                <ul className="space-y-1">
                  {analisis.variabel.map((v) => (
                    <li key={v.kode} className="flex items-center gap-2"><span className="badge-blue">{v.kode}</span><span>{v.nama}{v.catatan ? ` · ${v.catatan}` : ''}</span></li>
                  ))}
                </ul>
                <p className={`mt-2 ${analisis.puebi.ok ? 'text-emerald-600' : 'text-amber-600'}`}>{analisis.puebi.pesan}</p>
              </div>
            )}
          </div>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={2} />Jenis &amp; metode penelitian</label>
            <p className="muted mb-2 text-xs">Metode menentukan susunan Bab III dan Bab IV.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label text-xs">Jenis penelitian</label>
                <select className="field" value={f.jenis} onChange={set('jenis')}>{JENIS.map((o) => <option key={o}>{o}</option>)}</select>
              </div>
              <div>
                <label className="label text-xs">Jenjang</label>
                <select className="field" value={f.jenjang} onChange={set('jenjang')}>{['S1', 'S2', 'S3', 'D4'].map((o) => <option key={o}>{o}</option>)}</select>
              </div>
            </div>
            <Link href="/dashboard/member/artikel-sinta/baru" className="mt-2 inline-block text-xs font-semibold text-brand-blue">Ubah Skripsi → Artikel</Link>
            <p className="muted text-[11px]">Membuka formulir artikel</p>
            <div className="mt-3">
              <label className="label text-xs">Metode penelitian</label>
              <select className="field" value={f.metode} onChange={set('metode')}>{METODE.map((o) => <option key={o}>{o}</option>)}</select>
              {KET_METODE[f.metode] && <p className="muted mt-1 text-[11px]">{KET_METODE[f.metode]}</p>}
            </div>
          </div>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={3} />Tahap pengerjaan</label>
            <p className="muted mb-2 text-xs">Pilih sesuai kesiapan penelitianmu.</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {TAHAP.map((t) => (
                <button key={t.id} type="button" onClick={() => setF({ ...f, tahap: t.id })}
                  className={`rounded-xl border p-3 text-left text-xs transition ${f.tahap === t.id ? 'border-brand-blue bg-brand-light dark:bg-slate-800' : 'border-line'}`}>
                  <p className="font-semibold">{t.nama}</p>
                  <p className="muted mt-0.5">{t.ket}</p>
                </button>
              ))}
            </div>
            <p className="muted mt-2 text-[11px]">Tahap bisa diubah dari Studio. Bab I–III tetap tersimpan dan menjadi acuan Bab IV.</p>
            <div className="mt-3 rounded-xl border border-line p-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Pengaturan lanjutan</p>
              <div className="mt-1 flex items-center justify-between">
                <p className="text-xs font-semibold">{f.strukturBaku ? 'Struktur bab baku Bab I–V' : 'Susunan bab kustom'}</p>
                <button type="button" className="btn-ghost btn-sm" onClick={() => setF({ ...f, strukturBaku: !f.strukturBaku })}>Ubah</button>
              </div>
              {f.strukturBaku
                ? <p className="muted text-[11px]">Tanpa susunan bab kustom</p>
                : <ul className="muted mt-2 space-y-0.5 text-xs">{BAB_BAKU.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
          </div>
        </section>

        {/* ---------- BAGIAN 2 ---------- */}
        <section className="card-pad space-y-4">
          <header className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">2</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-fg">Bagian 2 dari 4</p>
          </header>
          <h2 className="h-title text-lg">Identitas &amp; kampus</h2>

          <div className="border-t border-line pt-3">
            <div className="flex items-center justify-between">
              <label className="label"><Nomor n={1} />Identitas mahasiswa</label>
              <button type="button" className="btn-ghost btn-sm" onClick={pakaiTerakhir}>Pakai data proyek terakhir</button>
            </div>
            <p className="muted mb-2 text-xs">Tercetak di halaman sampul.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="label text-xs">Nama lengkap</label><input className="field" value={f.nama} onChange={set('nama')} /></div>
              <div><label className="label text-xs">NIM</label><input className="field" value={f.nim} onChange={set('nim')} /></div>
            </div>
          </div>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={2} />Kampus &amp; logo</label>
            <p className="muted mb-2 text-xs">Ditulis dengan huruf kapital di sampul.</p>
            <div><label className="label text-xs">Nama kampus <span className="text-red-500">*</span></label><input className="field" value={f.kampus} onChange={set('kampus')} placeholder="Universitas ..." /></div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div><label className="label text-xs">Jurusan / Program studi</label><input className="field" value={f.jur} onChange={set('jur')} /></div>
              <div><label className="label text-xs">Fakultas</label><input className="field" value={f.fak} onChange={set('fak')} /></div>
            </div>
            <div className="mt-3">
              <label className="label text-xs">Logo kampus</label>
              <button type="button" className="btn-ghost btn-sm" onClick={() => fileLogo.current?.click()}>Unggah logo</button>
              <input ref={fileLogo} type="file" accept="image/png,image/jpeg" onChange={pilihLogo} className="hidden" />
              <p className="muted mt-1 text-[11px]">{f.logo ? `Terunggah: ${f.logo}` : 'PNG/JPG, maksimal 2 MB'}</p>
            </div>
          </div>
        </section>

        {/* ---------- BAGIAN 3 ---------- */}
        <section className="card-pad space-y-4">
          <header className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">3</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-fg">Bagian 3 dari 4</p>
          </header>
          <h2 className="h-title text-lg">Referensi &amp; sitasi</h2>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={1} />Gaya sitasi</label>
            <p className="muted mb-2 text-xs">Ikuti gaya yang diminta kampus atau pembimbingmu.</p>
            <select className="field" value={f.gayaSitasi} onChange={set('gayaSitasi')}>{GAYA_SITASI.map((s) => <option key={s}>{s}</option>)}</select>
          </div>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={2} />Data awal penelitian <span className="muted ml-1 font-normal">OPSIONAL</span></label>
            <p className="muted mb-2 text-xs">Angka atau hasil observasi awal untuk latar belakang Bab I.</p>
            <textarea rows={3} className="field" value={f.dataAwal} onChange={set('dataAwal')} placeholder="Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024)." />
            <div className="mt-2">
              <label className="label text-xs">Unggah file pendukung</label>
              <input type="file" className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-brand-light file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-blue" />
              <p className="muted mt-1 text-[11px]">PDF/DOCX · maks 10 MB</p>
            </div>
          </div>

          <div className="border-t border-line pt-3">
            <div className="flex items-center justify-between">
              <label className="label"><Nomor n={3} />Unggah artikel atau buku <span className="muted ml-1 font-normal">OPSIONAL</span></label>
              <span className="muted text-xs">{f.artikel.length}/20 sumber</span>
            </div>
            <p className="muted mb-2 text-xs">Arahan pembimbing atau jurnal pilihanmu — dipakai di bagian yang relevan.</p>
            <input type="file" multiple onChange={unggahArtikel} className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-brand-light file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-blue" />
            <p className="muted mt-2 text-[11px]">Untuk sumber yang wajib kamu pakai — arahan pembimbing, buku teori, atau jurnal berlangganan yang tak muncul di pencarian. Sistem membaca identitasnya, lalu kamu periksa dulu sebelum disimpan. Sumber ini ikut masuk Daftar Pustaka bila benar-benar disitasi.</p>
            <p className="muted mt-1 text-[11px]">Maks 15MB. PDF hasil scan tak bisa dibaca otomatis.</p>
            <div className="mt-3 rounded-xl border border-line bg-surface p-3 dark:bg-slate-800/50">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Pengaturan lanjutan</p>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="label text-xs">Tahun terbit</label>
                  <select className="field" value={f.tahun} onChange={set('tahun')}>{TAHUN_MIN.map((t) => <option key={t} value={t}>{t === 'Semua' ? 'Semua tahun terbit' : t}</option>)}</select>
                </div>
                <div>
                  <label className="label text-xs">Asal referensi</label>
                  <select className="field" value={f.referensiDari} onChange={set('referensiDari')}>
                    <option value="all">Indonesia + Internasional</option>
                    <option value="id">Utama Indonesia</option>
                    <option value="id_saja">Bahasa Indonesia saja</option>
                    <option value="en">Utama Internasional</option>
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Sumber referensi</label>
                  <select className="field" defaultValue="umum">
                    <option value="umum">Sumber umum</option>
                    <option value="jurnal">Jurnal &amp; artikel</option>
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Bahasa tulisan</label>
                  <select className="field" value={f.bahasa} onChange={set('bahasa')}>
                    <option value="id">Bahasa Indonesia</option>
                    <option value="en">Inggris</option>
                  </select>
                </div>
                <div>
                  <label className="label text-xs">Cari data fenomena</label>
                  <select className="field" value={f.fenomena ? 'ya' : 'tidak'} onChange={(e) => setF({ ...f, fenomena: e.target.value === 'ya' })}>
                    <option value="ya">ya</option>
                    <option value="tidak">tidak</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- BAGIAN 4 ---------- */}
        <section className="card-pad space-y-4">
          <header className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">4</span>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-fg">Bagian 4 dari 4</p>
          </header>
          <h2 className="h-title text-lg">Tinjau &amp; buat</h2>

          <div className="border-t border-line pt-3">
            <label className="label"><Nomor n={1} />Ringkasan pilihanmu</label>
            <p className="muted mb-2 text-xs">Periksa sekali lagi sebelum proyek dibuat.</p>

            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-line p-3">
                <div className="flex items-center justify-between"><p className="font-semibold">1 · Judul &amp; penelitian</p><span className="muted">ubah</span></div>
                <dl className="muted mt-1 space-y-0.5">
                  <div className="flex justify-between gap-2"><dt>Judul</dt><dd className="text-right text-fg">{f.judul || 'Belum diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Jenis</dt><dd>{f.jenis}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Metode</dt><dd>{f.metode || 'Belum dipilih'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Tahap</dt><dd>{TAHAP.find((t) => t.id === f.tahap)?.nama}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Struktur bab</dt><dd>{f.strukturBaku ? 'Baku' : 'Kustom'}</dd></div>
                </dl>
              </div>
              <div className="rounded-xl border border-line p-3">
                <div className="flex items-center justify-between"><p className="font-semibold">2 · Identitas &amp; kampus</p><span className="muted">ubah</span></div>
                <dl className="muted mt-1 space-y-0.5">
                  <div className="flex justify-between gap-2"><dt>Nama</dt><dd className="text-right text-fg">{f.nama || user?.nama || 'Belum diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>NIM</dt><dd>{f.nim || 'Belum diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Kampus</dt><dd className="text-right text-fg">{f.kampus || 'Belum diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Program studi</dt><dd className="text-right">{f.jur || 'Belum diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Fakultas</dt><dd>{f.fak || 'Tidak diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Logo</dt><dd>{f.logo || 'Tanpa logo'}</dd></div>
                </dl>
              </div>
              <div className="rounded-xl border border-line p-3">
                <div className="flex items-center justify-between"><p className="font-semibold">3 · Referensi &amp; sitasi</p><span className="muted">ubah</span></div>
                <dl className="muted mt-1 space-y-0.5">
                  <div className="flex justify-between gap-2"><dt>Gaya sitasi</dt><dd>{f.gayaSitasi}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Asal referensi</dt><dd>{f.referensiDari === 'id' ? 'Utama Indonesia' : f.referensiDari === 'id_saja' ? 'Bahasa Indonesia saja' : f.referensiDari === 'en' ? 'Utama Internasional' : 'Indonesia + Internasional'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Sumber referensi</dt><dd>Umum</dd></div>
                  <div className="flex justify-between gap-2"><dt>Tahun terbit</dt><dd>{f.tahun === 'Semua' ? 'Semua tahun' : `≥ ${f.tahun}`}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Bahasa tulisan</dt><dd>{f.bahasa === 'en' ? 'Inggris' : 'Indonesia'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Data fenomena</dt><dd>{f.fenomena ? 'Dicari otomatis' : 'Tidak dicari'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Data awal</dt><dd>{f.dataAwal ? 'Terisi' : 'Tidak diisi'}</dd></div>
                  <div className="flex justify-between gap-2"><dt>Unggahan</dt><dd>{f.artikel.length ? `${f.artikel.length} berkas` : 'Tidak ada'}</dd></div>
                </dl>
              </div>
            </div>

            <p className="muted mt-3 text-[11px]">Pilihan di atas menentukan arah seluruh naskah. Mengubahnya nanti berarti generate ulang.</p>
          </div>

          <div className="flex items-center justify-between border-t border-line pt-3">
            <p className="text-sm font-semibold">Total {metodeDipilih(f) ? est.total : '—'} · sisa {kreditSaldo}</p>
            <button className="btn-primary" disabled={muat}>{muat ? 'Membuat proyek…' : 'Buat proyek'}</button>
          </div>
        </section>
      </div>

      {/* ============ KOLOM PRATINJAU (sticky) ============ */}
      <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-xl border border-line p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Pratinjau sampul</p>
          <p className="muted text-[11px]">mengikuti isianmu</p>
          <div className="mt-3 text-center text-xs">
            <p className="text-[10px] font-bold tracking-widest">{jenisInti.toUpperCase()}</p>
            <p className="mt-2 font-semibold uppercase leading-5">{f.judul || 'JUDUL PENELITIAN'}</p>
            <div className="mt-2 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full border border-dashed border-line text-[9px] text-slate-400">{f.logo ? 'Logo' : 'Logo kampus'}</span></div>
            <p className="muted mt-2">Diajukan untuk memenuhi salah satu syarat memperoleh gelar akademik</p>
            <p className="mt-2">Disusun oleh:</p>
            <p className="font-semibold">{f.nama || user?.nama || '(Nama)'}</p>
            <p>NIM. {f.nim || '———'}</p>
            <p className="mt-2 uppercase">{f.jur || 'NAMA PROGRAM STUDI - MOHON DIGANTI'}</p>
            <p className="uppercase">{f.fak || 'FAKULTAS …'}</p>
            <p className="font-semibold uppercase">{f.kampus || 'NAMA UNIVERSITAS - MOHON DIGANTI'}</p>
            <p>2026/2027</p>
          </div>
        </div>

        <div className="rounded-xl border border-line p-4">
          <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Bab yang akan ditulis</p>
          {metodeDipilih(f) ? (
            <ul className="mt-3 space-y-1 text-xs">
              {BAB_BAKU.slice(0, f.tahap === 'pra-proposal' ? 1 : f.tahap === 'proposal' ? 3 : 5).map((b) => (
                <li key={b} className="flex items-center justify-between"><span>{b}</span><span className="muted">{biayaBab(BAB_BAKU.indexOf(b) + 1)} kredit</span></li>
              ))}
              {f.tahap !== 'pra-proposal' && <li className="flex items-center justify-between"><span>Lampiran</span><span className="muted">1 kredit</span></li>}
            </ul>
          ) : (
            <>
              <p className="muted mt-2 text-xs font-semibold">Metode belum dipilih</p>
              <p className="muted text-xs">Pilih metode penelitian dulu — susunan bab mengikuti metode.</p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-slate-500">Perkiraan kredit</p>
              <p className="muted text-xs">Muncul setelah metode penelitian dipilih.</p>
            </>
          )}
          <p className="muted mt-3 text-[11px]">Sampul, halaman awal &amp; daftar isi gratis</p>
          <p className="muted text-[11px]">Dipotong per bab saat bab itu ditulis · sisa kreditmu {kreditSaldo}</p>
        </div>
      </aside>
    </form>
  );
}

// Metode selalu punya nilai default, tapi pratinjau live menampilkan keadaan "belum dipilih"
// sebelum pengguna menyentuh pilihan metode. Kita anggap terpilih bila judul sudah diisi.
function metodeDipilih(f) {
  return Boolean(f.judul && f.judul.trim().length > 0);
}
