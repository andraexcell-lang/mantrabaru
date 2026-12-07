'use client';
import { useMemo, useRef, useState } from 'react';
import { toast } from '@/components/Toaster';
import { METODE, GAYA_SITASI, TAHUN_MIN } from '@/lib/harga';

const PRESET = {
  skripsi: { jenjang: 'S1', label: 'Skripsi' },
  tesis: { jenjang: 'S2', label: 'Tesis' },
  disertasi: { jenjang: 'S3', label: 'Disertasi' },
};

const SUMBER = ['Umum', 'Terindeks Sinta', 'Terindeks Scopus'];

export default function CobaWizard({ jenis = 'skripsi' }) {
  const p = PRESET[jenis] || PRESET.skripsi;
  const [f, setF] = useState({
    judul: '', jenisPenelitian: p.label, metode: 'Kuantitatif',
    nama: '', nim: '', kampus: '', jur: '', fak: '',
    logo: '', tahun: 'Semua', referensiDari: 'all', gayaSitasi: 'APA 7th',
    sumber: { Umum: true, 'Terindeks Sinta': true, 'Terindeks Scopus': false },
  });
  const [turnstile, setTurnstile] = useState(false);
  const [muat, setMuat] = useState(false);
  const fileRef = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const toggleSumber = (s) => setF({ ...f, sumber: { ...f.sumber, [s]: !f.sumber[s] } });

  const sumberTerpilih = useMemo(() => Object.entries(f.sumber).filter(([, v]) => v).map(([k]) => k), [f.sumber]);

  function pilihLogo(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { toast('Ukuran logo maksimal 2MB.', 'error'); e.target.value = ''; return; }
    setF({ ...f, logo: file.name });
  }

  async function submit(e) {
    e.preventDefault();
    if (!f.judul.trim()) { toast('Isi judul penelitian terlebih dahulu.', 'error'); return; }
    if (!f.nama.trim() || !f.nim.trim()) { toast('Isi Nama dan NIM untuk halaman depan skripsi.', 'error'); return; }
    if (!f.kampus.trim()) { toast('Isi nama kampus dulu.', 'error'); return; }
    if (!turnstile) { toast('Centang verifikasi "Saya bukan robot" dulu.', 'error'); return; }
    setMuat(true);
    try {
      const r = await fetch('/api/coba/skripsi/create', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, jenjang: p.jenjang, sumberReferensi: sumberTerpilih, cfTurnstileResponse: 'simulasi-token' }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'Gagal membuat proyek demo.');
      window.location.href = j.redirect || '/coba';
    } catch (err) { toast(err.message || 'Gagal membuat proyek demo.', 'error'); setMuat(false); }
  }

  return (
    <form onSubmit={submit} className="card-pad space-y-5">
      <div>
        <label className="label" htmlFor="judul">Judul Penelitian <span className="text-red-500">*</span></label>
        <input id="judul" required className="field" placeholder="Pengaruh ... dan ... terhadap ... melalui ..." value={f.judul} onChange={set('judul')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Jenis Penelitian</label>
          <select className="field" value={f.jenisPenelitian} onChange={set('jenisPenelitian')}>
            {['Skripsi S1', 'Tesis S2', 'Disertasi S3'].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Metode</label>
          <select className="field" value={f.metode} onChange={set('metode')}>
            {METODE.map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Nama <span className="text-red-500">*</span></label><input id="nama" className="field" placeholder="Nama penulis" value={f.nama} onChange={set('nama')} /></div>
        <div><label className="label">NIM <span className="text-red-500">*</span></label><input id="nim" className="field" placeholder="Nomor induk mahasiswa" value={f.nim} onChange={set('nim')} /></div>
      </div>

      <div>
        <label className="label">Nama Kampus <span className="text-red-500">*</span></label>
        <input id="kampus" className="field" placeholder="mis. Universitas Terbuka" value={f.kampus} onChange={set('kampus')} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Jurusan</label><input id="jur" className="field" value={f.jur} onChange={set('jur')} /></div>
        <div><label className="label">Fakultas</label><input id="fak" className="field" value={f.fak} onChange={set('fak')} /></div>
      </div>

      <div>
        <label className="label">Logo Kampus <span className="muted font-normal">(opsional — PNG/JPG, maks 2MB)</span></label>
        <input ref={fileRef} type="file" accept="image/png,image/jpeg" onChange={pilihLogo} className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-brand-light file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-blue" />
        {f.logo && <p className="muted mt-1 text-xs">Terunggah: {f.logo}</p>}
      </div>

      <div className="rounded-xl border border-line bg-surface p-4 dark:bg-slate-800/50">
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Pengaturan Sitasi</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label text-xs">Sortir tahun (minimal)</label>
            <select className="field" value={f.tahun} onChange={set('tahun')}>
              {TAHUN_MIN.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="label text-xs">Referensi dari</label>
            <select className="field" value={f.referensiDari} onChange={set('referensiDari')}>
              <option value="all">Indonesia + Internasional</option>
              <option value="id">Utama Indonesia</option>
              <option value="id_saja">Bahasa Indonesia saja</option>
              <option value="en">Utama Internasional</option>
            </select>
          </div>
        </div>
        <p className="muted mt-2 text-[11px] leading-5">
          Setiap pilihan memuat kedua asal: &ldquo;Utama&rdquo; = sebagian besar (±80%) rujukan jurnal dari asal itu,
          sisanya (±10–20%). Jurnal SINTA berbahasa Inggris dihitung Indonesia.
        </p>
        <div className="mt-3">
          <label className="label text-xs">Gaya sitasi</label>
          <select className="field" value={f.gayaSitasi} onChange={set('gayaSitasi')}>
            {GAYA_SITASI.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="mt-3">
          <label className="label text-xs">Sumber referensi</label>
          <div className="flex flex-wrap gap-3">
            {SUMBER.map((s) => (
              <label key={s} className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={!!f.sumber[s]} onChange={() => toggleSumber(s)} />
                {s}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Turnstile simulasi */}
      <input type="hidden" name="cf-turnstile-response" value={turnstile ? 'simulasi-token' : ''} />
      <button type="button" onClick={() => setTurnstile((v) => !v)}
        className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs transition ${turnstile ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40' : 'border-line bg-surface'}`}>
        <span className={`grid h-6 w-6 place-items-center rounded border ${turnstile ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300 bg-white'}`}>{turnstile ? '✓' : ''}</span>
        <span className="flex-1 font-medium">{turnstile ? 'Verifikasi berhasil' : 'Verifikasi Cloudflare — Saya bukan robot'}</span>
        <span className="text-[10px] text-slate-400">Turnstile</span>
      </button>

      <button className="btn-primary w-full" disabled={muat}>{muat ? 'AI sedang menulis…' : 'Buat bagian pertama gratis'}</button>
      <p className="muted text-center text-xs">Coba tanpa kartu kredit. Daftar gratis untuk mengunduh &amp; menyimpan hasil.</p>
    </form>
  );
}
