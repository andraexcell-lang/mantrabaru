'use client';
import { useState } from 'react';
import { simpanOnboardingAction } from '@/server/actions/auth';
import { toast } from '@/components/Toaster';
import { KAMPUS } from '@/lib/seed/akademik';

const LANGKAH = ['Profil', 'Kampus', 'Preferensi'];

export default function OnboardingWizard({ user }) {
  const [langkah, setLangkah] = useState(0);
  const [data, setData] = useState({
    panggilan: user?.panggilan || '',
    universitas: user?.universitas || '',
    jurusan: user?.jurusan || '',
    jenjang: user?.jenjang || 'S1',
    nim: user?.nim || '',
    target: '6 bulan',
    kendala: 'Menemukan judul',
  });
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function selesai() {
    setMuat(true);
    const r = await simpanOnboardingAction(data);
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal menyimpan.', 'error'); return; }
    toast('Profil tersimpan. Selamat bekerja!', 'ok');
    window.location.href = '/dashboard/member';
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-6 flex items-center gap-2">
        {LANGKAH.map((l, i) => (
          <div key={l} className="flex flex-1 items-center gap-2">
            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i <= langkah ? 'bg-brand-blue text-white' : 'bg-slate-200 text-slate-500 dark:bg-slate-800'}`}>{i + 1}</span>
            <span className={`text-xs font-semibold ${i <= langkah ? 'text-brand-blue' : 'muted'}`}>{l}</span>
            {i < LANGKAH.length - 1 && <span className="h-px flex-1 bg-line" />}
          </div>
        ))}
      </div>

      <div className="card-pad space-y-4">
        {langkah === 0 && (
          <>
            <h1 className="h-title text-xl">Kenalan dulu, yuk</h1>
            <p className="muted text-sm">Nama panggilan dipakai AI dan penguji simulasi saat menyapa Anda.</p>
            <div>
              <label className="label">Nama panggilan</label>
              <input className="field" value={data.panggilan} onChange={set('panggilan')} placeholder="Dedi" />
            </div>
            <div>
              <label className="label">NIM (opsional)</label>
              <input className="field" value={data.nim} onChange={set('nim')} placeholder="041234567" />
            </div>
          </>
        )}

        {langkah === 1 && (
          <>
            <h1 className="h-title text-xl">Kampus & program studi</h1>
            <p className="muted text-sm">Pedoman format naskah akan menyesuaikan kampus Anda.</p>
            <div>
              <label className="label">Universitas</label>
              <input className="field" list="daftar-kampus" value={data.universitas} onChange={set('universitas')} placeholder="Ketik nama kampus" />
              <datalist id="daftar-kampus">{KAMPUS.map((k) => <option key={k} value={k} />)}</datalist>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="label">Jurusan</label>
                <input className="field" value={data.jurusan} onChange={set('jurusan')} placeholder="Manajemen" />
              </div>
              <div>
                <label className="label">Jenjang</label>
                <select className="field" value={data.jenjang} onChange={set('jenjang')}>
                  <option>S1</option><option>S2</option><option>S3</option><option>D3</option><option>D4</option>
                </select>
              </div>
            </div>
          </>
        )}

        {langkah === 2 && (
          <>
            <h1 className="h-title text-xl">Target & kendala</h1>
            <p className="muted text-sm">Kami akan menyusun rencana kerja yang realistis.</p>
            <div>
              <label className="label">Target selesai</label>
              <select className="field" value={data.target} onChange={set('target')}>
                <option>3 bulan</option><option>6 bulan</option><option>9 bulan</option><option>12 bulan</option>
              </select>
            </div>
            <div>
              <label className="label">Kendala terbesar saat ini</label>
              <select className="field" value={data.kendala} onChange={set('kendala')}>
                <option>Menemukan judul</option><option>Menyusun Bab I</option><option>Mencari referensi</option>
                <option>Mengolah data</option><option>Menurunkan Turnitin</option><option>Persiapan sidang</option>
              </select>
            </div>
            <div className="rounded-xl border border-line bg-surface p-3 text-xs">
              <p className="font-semibold">Ringkasan</p>
              <p className="muted mt-1">{data.panggilan || 'Pengguna'} · {data.jenjang} {data.jurusan || '-'} · {data.universitas || '-'}</p>
              <p className="muted">Target {data.target} · fokus {data.kendala}</p>
            </div>
          </>
        )}

        <div className="flex items-center justify-between pt-2">
          <button className="btn-ghost btn-sm" disabled={langkah === 0} onClick={() => setLangkah(langkah - 1)}>Kembali</button>
          {langkah < 2 ? (
            <button className="btn-primary btn-sm" onClick={() => setLangkah(langkah + 1)}>Lanjut</button>
          ) : (
            <button className="btn-primary btn-sm" onClick={selesai} disabled={muat}>{muat ? 'Menyimpan…' : 'Mulai bekerja'}</button>
          )}
        </div>
      </div>
      <p className="muted mt-4 text-center text-xs">Langkah ini bisa dilewati — profil dapat diubah di Pengaturan.</p>
    </div>
  );
}