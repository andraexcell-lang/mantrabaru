'use client';
import { useMemo, useRef, useState } from 'react';
import { buatProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { METODE, GAYA_SITASI, TAHUN_MIN, TAHAP, rincianKredit, biayaBab } from '@/lib/harga';
import { analisisJudul } from '@/lib/judul';

const JENIS = ['Skripsi', 'Tesis', 'Disertasi', 'Artikel', 'Karil UT'];
const BAB_BAKU = ['Bab I Pendahuluan', 'Bab II Tinjauan Pustaka', 'Bab III Metodologi', 'Bab IV Hasil Penelitian dan Pembahasan', 'Bab V Penutup'];

export default function ProyekBaruForm({ user, kreditSaldo = 0 }) {
  const [bagian, setBagian] = useState(1);
  const [f, setF] = useState({
    judul: '',
    jenis: 'Skripsi', jenjang: user?.jenjang || 'S1', metode: 'Kuantitatif',
    tahap: 'penuh', strukturBaku: true,
    nama: user?.nama || '', nim: user?.nim || '',
    kampus: user?.universitas || '', jur: user?.jurusan || '', fak: '', logo: '',
    gayaSitasi: 'APA 7th', dataAwal: '', artikel: [],
    tahun: 'Semua', referensiDari: 'all', bahasa: 'id',
  });
  const [muat, setMuat] = useState(false);
  const fileLogo = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const analisis = useMemo(() => analisisJudul(f.judul), [f.judul]);
  const est = useMemo(() => rincianKredit({ tahap: f.tahap, withLampiran: true }), [f.tahap]);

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
    setF({ ...f, nama: user?.nama || f.nama, nim: user?.nim || f.nim, kampus: user?.universitas || f.kampus, jur: user?.jurusan || f.jur });
    toast('Data identitas terakhir dipakai.', 'ok');
  }

  async function submit(e) {
    e.preventDefault();
    if (!f.judul.trim()) { toast('Isi judul penelitian dulu.', 'error'); setBagian(1); return; }
    if (!f.kampus.trim()) { toast('Isi nama kampus dulu.', 'error'); setBagian(2); return; }
    setMuat(true);
    const r = await buatProyekAction({ ...f, variabel: analisis.judul });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal membuat proyek.', 'error'); return; }
    toast('Proyek dibuat! Memulai generate…', 'ok');
    window.location.href = `/dashboard/member/studio/${r.proyekId}`;
  }

  const bagianLabel = ['Judul & penelitian', 'Identitas & kampus', 'Referensi & sitasi', 'Tinjau & buat'];

  return (
    <div className="space-y-5">
      {/* Navigasi bagian */}
      <div className="flex flex-wrap gap-2">
        {bagianLabel.map((l, i) => (
          <button key={l} type="button" onClick={() => setBagian(i + 1)}
            className={`btn-sm ${bagian === i + 1 ? 'btn-primary' : 'btn-ghost'}`}>{i + 1}. {l}</button>
        ))}
      </div>

      <form onSubmit={submit} className="space-y-5">
        {/* BAGIAN 1 */}
        {bagian === 1 && (
          <div className="space-y-5">
            <div className="card-pad">
              <p className="h-title text-base">BAGIAN 1 — Judul &amp; penelitian</p>
              <label className="label mt-3" htmlFor="judul">Judul penelitian <span className="text-red-500">*</span></label>
              <textarea id="judul" rows={3} className="field" placeholder="Pengaruh ... dan ... terhadap ... melalui ..." value={f.judul} onChange={set('judul')} />

              <div className="mt-3 rounded-xl border border-line bg-surface p-4 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Pemeriksa Judul</p>
                {f.judul.trim() ? (
                  <>
                    <p className="mt-2 text-xs font-semibold">{analisis.jumlahKata} kata</p>
                    <ul className="mt-2 space-y-1 text-xs">
                      {analisis.variabel.map((v) => (
                        <li key={v.kode} className="flex items-center gap-2">
                          <span className="badge-blue">{v.kode}</span>
                          <span>{v.nama}{v.catatan ? ` · ${v.catatan}` : ''}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="muted mt-2 text-xs">{analisis.ringkas}</p>
                    <p className={`mt-1 text-xs ${analisis.puebi.ok ? 'text-emerald-600' : 'text-amber-600'}`}>{analisis.puebi.pesan}</p>
                  </>
                ) : (
                  <p className="muted mt-2 text-xs">Tulis judul — variabel (X1, X2, Y, Z) dan jumlah kata terbaca otomatis.</p>
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label">Jenis penelitian</label>
                  <select className="field" value={f.jenis} onChange={set('jenis')}>{JENIS.map((o) => <option key={o}>{o}</option>)}</select>
                </div>
                <div>
                  <label className="label">Jenjang</label>
                  <select className="field" value={f.jenjang} onChange={set('jenjang')}>{['S1', 'S2', 'S3', 'D4'].map((o) => <option key={o}>{o}</option>)}</select>
                </div>
              </div>
              <div className="mt-3">
                <label className="label">Metode penelitian</label>
                <select className="field" value={f.metode} onChange={set('metode')}>{METODE.map((o) => <option key={o}>{o}</option>)}</select>
              </div>

              <div className="mt-4">
                <label className="label">Tahap</label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {TAHAP.map((t) => (
                    <button key={t.id} type="button" onClick={() => setF({ ...f, tahap: t.id })}
                      className={`rounded-xl border p-3 text-left text-xs transition ${f.tahap === t.id ? 'border-brand-blue bg-brand-light dark:bg-slate-800' : 'border-line'}`}>
                      <p className="font-semibold">{t.nama}</p>
                      <p className="muted mt-0.5">{t.ket}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-line p-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold">Pengaturan lanjutan: {f.strukturBaku ? 'Struktur bab baku Bab I–V' : 'Struktur kustom'}</p>
                  <button type="button" className="btn-ghost btn-sm" onClick={() => setF({ ...f, strukturBaku: !f.strukturBaku })}>Ubah</button>
                </div>
                {!f.strukturBaku && <ul className="muted mt-2 space-y-0.5 text-xs">{BAB_BAKU.map((b) => <li key={b}>{b}</li>)}</ul>}
              </div>
            </div>
            <div className="flex justify-end"><button type="button" className="btn-primary btn-sm" onClick={() => setBagian(2)}>Lanjut →</button></div>
          </div>
        )}

        {/* BAGIAN 2 */}
        {bagian === 2 && (
          <div className="space-y-5">
            <div className="card-pad">
              <div className="flex items-center justify-between">
                <p className="h-title text-base">BAGIAN 2 — Identitas &amp; kampus</p>
                <button type="button" className="btn-ghost btn-sm" onClick={pakaiTerakhir}>Pakai data proyek terakhir</button>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div><label className="label">Nama</label><input className="field" value={f.nama} onChange={set('nama')} /></div>
                <div><label className="label">NIM</label><input className="field" value={f.nim} onChange={set('nim')} /></div>
              </div>
              <div className="mt-3">
                <label className="label">Nama kampus <span className="text-red-500">*</span></label>
                <input className="field" value={f.kampus} onChange={set('kampus')} placeholder="Universitas ..." />
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div><label className="label">Jurusan / Program Studi</label><input className="field" value={f.jur} onChange={set('jur')} /></div>
                <div><label className="label">Fakultas</label><input className="field" value={f.fak} onChange={set('fak')} /></div>
              </div>
              <div className="mt-3">
                <label className="label">Logo kampus (opsional — PNG/JPG, maks 2MB)</label>
                <input ref={fileLogo} type="file" accept="image/png,image/jpeg" onChange={pilihLogo} className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-brand-light file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-blue" />
                {f.logo && <p className="muted mt-1 text-xs">Terunggah: {f.logo}</p>}
              </div>
            </div>
            <div className="flex justify-between"><button type="button" className="btn-ghost btn-sm" onClick={() => setBagian(1)}>← Kembali</button><button type="button" className="btn-primary btn-sm" onClick={() => setBagian(3)}>Lanjut →</button></div>
          </div>
        )}

        {/* BAGIAN 3 */}
        {bagian === 3 && (
          <div className="space-y-5">
            <div className="card-pad">
              <p className="h-title text-base">BAGIAN 3 — Referensi &amp; sitasi</p>
              <div className="mt-3">
                <label className="label">Gaya sitasi</label>
                <select className="field" value={f.gayaSitasi} onChange={set('gayaSitasi')}>{GAYA_SITASI.map((s) => <option key={s}>{s}</option>)}</select>
              </div>
              <div className="mt-3">
                <label className="label">Data awal penelitian (opsional)</label>
                <textarea rows={3} className="field" value={f.dataAwal} onChange={set('dataAwal')} placeholder="Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024)." />
              </div>
              <div className="mt-3">
                <label className="label">Unggah artikel sendiri ({f.artikel.length}/20 sumber)</label>
                <input type="file" multiple onChange={unggahArtikel} className="block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-brand-light file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-blue" />
                {f.artikel.length > 0 && <p className="muted mt-1 text-xs">{f.artikel.length} artikel siap dipakai sebagai sumber.</p>}
              </div>
              <div className="mt-4 rounded-xl border border-line bg-surface p-4 dark:bg-slate-800/50">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Pengaturan lanjutan</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="label text-xs">Tahun terbit (minimal)</label>
                    <select className="field" value={f.tahun} onChange={set('tahun')}>{TAHUN_MIN.map((t) => <option key={t} value={t}>{t}</option>)}</select>
                  </div>
                  <div>
                    <label className="label text-xs">Asal referensi</label>
                    <select className="field" value={f.referensiDari} onChange={set('referensiDari')}>
                      <option value="all">Indonesia + Internasional</option>
                      <option value="id">Utama Indonesia</option>
                      <option value="en">Utama Internasional</option>
                    </select>
                  </div>
                  <div>
                    <label className="label text-xs">Bahasa</label>
                    <select className="field" value={f.bahasa} onChange={set('bahasa')}>
                      <option value="id">Indonesia</option>
                      <option value="en">Inggris</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex justify-between"><button type="button" className="btn-ghost btn-sm" onClick={() => setBagian(2)}>← Kembali</button><button type="button" className="btn-primary btn-sm" onClick={() => setBagian(4)}>Lanjut →</button></div>
          </div>
        )}

        {/* BAGIAN 4 */}
        {bagian === 4 && (
          <div className="space-y-5">
            <div className="card-pad">
              <p className="h-title text-base">BAGIAN 4 — Tinjau &amp; buat</p>
              <div className="mt-3 space-y-2 text-sm">
                <p><span className="muted">Judul:</span> {f.judul || '—'}</p>
                <p><span className="muted">Jenis &amp; metode:</span> {f.jenis} {f.jenjang} · {f.metode}</p>
                <p><span className="muted">Tahap:</span> {TAHAP.find((t) => t.id === f.tahap)?.nama}</p>
                <p><span className="muted">Identitas:</span> {f.nama || '—'} ({f.nim || '—'}) · {f.kampus || '—'}</p>
                <p><span className="muted">Sitasi:</span> {f.gayaSitasi} · tahun minimal {f.tahun} · {f.referensiDari === 'id' ? 'Utama Indonesia' : f.referensiDari === 'en' ? 'Utama Internasional' : 'Indonesia + Internasional'}</p>
              </div>

              <div className="mt-4 rounded-xl border border-line bg-surface p-4 dark:bg-slate-800/50">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Perkiraan kredit</p>
                  <p className="text-sm font-semibold">Total {est.total} · sisa {kreditSaldo}</p>
                </div>
                <ul className="mt-2 space-y-1 text-xs">
                  {est.baris.map((b) => (
                    <li key={b.label} className="flex items-center justify-between">
                      <span>{b.label}</span>
                      <span className="font-semibold">{b.nilai}</span>
                    </li>
                  ))}
                </ul>
                <p className="muted mt-2 text-[11px]">Sampul, halaman awal &amp; daftar isi gratis · Dipotong per bab saat bab itu ditulis — sisa kreditmu {kreditSaldo}</p>
              </div>

              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl border border-line p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Pratinjau sampul</p>
                  <div className="mt-3 text-center text-xs">
                    <p className="font-bold uppercase">{f.jenis.toUpperCase()}</p>
                    <p className="mt-2 font-semibold uppercase leading-5">{f.judul || 'JUDUL PENELITIAN'}</p>
                    <p className="muted mt-2">Diajukan untuk memenuhi salah satu syarat memperoleh gelar akademik</p>
                    <div className="mt-2 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full border border-dashed border-line text-[9px] text-slate-400">Logo</span></div>
                    <p className="mt-2">Disusun oleh:</p>
                    <p className="font-semibold">{f.nama || '(Nama)'}</p>
                    <p>NIM. {f.nim || '———'}</p>
                    <p className="mt-2 uppercase">{f.jur || 'PROGRAM STUDI'}</p>
                    <p className="uppercase">{f.fak || 'FAKULTAS …'}</p>
                    <p className="font-semibold uppercase">{f.kampus || 'UNIVERSITAS …'}</p>
                    <p>2026/2027</p>
                  </div>
                </div>
                <div className="rounded-xl border border-line p-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Bab yang akan ditulis</p>
                  <ul className="mt-3 space-y-1 text-xs">
                    {BAB_BAKU.slice(0, f.tahap === 'pra-proposal' ? 1 : f.tahap === 'proposal' ? 3 : 5).map((b) => (
                      <li key={b} className="flex items-center justify-between">
                        <span>{b}</span>
                        <span className="muted">{biayaBab(BAB_BAKU.indexOf(b) + 1)} kredit</span>
                      </li>
                    ))}
                  </ul>
                  <p className="muted mt-3 text-[11px]">Perkiraan kredit muncul setelah metode penelitian dipilih.</p>
                </div>
              </div>

              <button className="btn-primary mt-4 w-full" disabled={muat}>{muat ? 'Membuat proyek…' : 'Buat proyek'}</button>
            </div>
            <div className="flex justify-start"><button type="button" className="btn-ghost btn-sm" onClick={() => setBagian(3)}>← Kembali</button></div>
          </div>
        )}
      </form>
    </div>
  );
}
