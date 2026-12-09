'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { simpanProfilAction, buatApiKeyAction, cabutApiKeyAction } from '@/server/actions/extra';
import { toast } from '@/components/Toaster';
import { KAMPUS } from '@/lib/seed/akademik';

const TAB = ['Profil', 'Kunci API', 'Notifikasi', 'Tampilan'];

export default function SettingsClient({ user, apiKeys = [], pushSetting = {} }) {
  const [tab, setTab] = useState('Profil');
  const router = useRouter();
  const [profil, setProfil] = useState({ nama: user.nama || '', panggilan: user.panggilan || '', universitas: user.universitas || '', jurusan: user.jurusan || '', jenjang: user.jenjang || 'S1', nim: user.nim || '' });
  const [muat, setMuat] = useState('');
  const [notif, setNotif] = useState({ chat: true, grup: true, proyek: true, affiliate: true, ...pushSetting });
  const [namaKunci, setNamaKunci] = useState('');
  const [kunciBaru, setKunciBaru] = useState(null);

  const set = (k) => (e) => setProfil({ ...profil, [k]: e.target.value });

  async function simpanProfil(e) {
    e.preventDefault();
    setMuat('profil');
    const r = await simpanProfilAction(profil);
    setMuat('');
    toast(r.ok ? 'Profil diperbarui.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  async function tambahKunci(e) {
    e.preventDefault();
    setMuat('kunci');
    const r = await buatApiKeyAction({ nama: namaKunci });
    setMuat('');
    if (!r.ok) { toast(r.error, 'error'); return; }
    setKunciBaru(r.item.kunci);
    setNamaKunci('');
    toast('Kunci API dibuat. Salin sekarang — hanya ditampilkan sekali.', 'ok');
    router.refresh();
  }

  async function cabut(id) {
    if (!window.confirm('Cabut kunci ini? Add-in yang memakainya akan berhenti bekerja.')) return;
    const r = await cabutApiKeyAction({ id });
    toast(r.ok ? 'Kunci dicabut.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  async function simpanNotif(k, v) {
    const baru = { ...notif, [k]: v };
    setNotif(baru);
    await fetch('/api/push/pengaturan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(baru) });
    toast('Preferensi notifikasi disimpan.', 'ok');
  }

  async function aktifkanPush() {
    if (!('Notification' in window)) { toast('Browser tidak mendukung notifikasi.', 'error'); return; }
    const izin = await Notification.requestPermission();
    if (izin !== 'granted') { toast('Izin notifikasi ditolak.', 'error'); return; }
    try {
      const r = await fetch('/api/push/kunci');
      const j = await r.json();
      toast(j.publicKey ? 'Notifikasi diaktifkan untuk perangkat ini.' : 'Kunci VAPID belum tersedia.', j.publicKey ? 'ok' : 'error');
      await fetch('/api/push/langganan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ izin, userAgent: navigator.userAgent }) });
    } catch { toast('Gagal mengaktifkan push.', 'error'); }
  }

  function gantiTema(t) {
    const el = document.documentElement;
    if (t === 'gelap') el.classList.add('dark'); else el.classList.remove('dark');
    localStorage.setItem('mantra-tema', t);
    toast(`Tema ${t === 'gelap' ? 'gelap' : 'terang'} diterapkan.`, 'ok');
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {TAB.map((t) => <button key={t} className={`btn-sm ${tab === t ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === 'Profil' && (
        <form onSubmit={simpanProfil} className="card-pad space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label">Nama lengkap</label><input className="field" value={profil.nama} onChange={set('nama')} /></div>
            <div><label className="label">Nama panggilan</label><input className="field" value={profil.panggilan} onChange={set('panggilan')} /></div>
            <div>
              <label className="label">Universitas</label>
              <input className="field" list="kampus-set" value={profil.universitas} onChange={set('universitas')} />
              <datalist id="kampus-set">{KAMPUS.map((k) => <option key={k} value={k} />)}</datalist>
            </div>
            <div><label className="label">Jurusan</label><input className="field" value={profil.jurusan} onChange={set('jurusan')} /></div>
            <div>
              <label className="label">Jenjang</label>
              <select className="field" value={profil.jenjang} onChange={set('jenjang')}><option>S1</option><option>S2</option><option>S3</option><option>D3</option><option>D4</option></select>
            </div>
            <div><label className="label">NIM</label><input className="field" value={profil.nim} onChange={set('nim')} /></div>
          </div>
          <div className="rounded-xl border border-line bg-surface p-3 text-xs">
            <p className="font-semibold">Akun</p>
            <p className="muted mt-1">{user.email} · terdaftar {user.createdAt ? new Date(user.createdAt).toLocaleDateString('id-ID') : '-'}</p>
          </div>
          <button className="btn-primary btn-sm" disabled={muat === 'profil'}>{muat === 'profil' ? 'Menyimpan…' : 'Simpan profil'}</button>
        </form>
      )}

      {tab === 'Kunci API' && (
        <div className="space-y-4">
          <form onSubmit={tambahKunci} className="card-pad space-y-3">
            <h2 className="h-title text-base">Kunci API untuk Word Add-in / integrasi</h2>
            <div className="flex gap-2">
              <input className="field" value={namaKunci} onChange={(e) => setNamaKunci(e.target.value)} placeholder="Nama perangkat, mis. Laptop Dedi" required />
              <button className="btn-primary btn-sm" disabled={muat === 'kunci'}>Buat kunci</button>
            </div>
            {kunciBaru && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs dark:bg-emerald-950/30">
                <p className="font-semibold">Kunci baru (salin sekarang):</p>
                <p className="mt-1 break-all font-mono">{kunciBaru}</p>
              </div>
            )}
            <p className="muted text-xs">Gunakan header <code>Authorization: Bearer mtr_…</code> pada permintaan ke /api/v1/projects.</p>
          </form>
          <div className="card-pad">
            <h2 className="h-title text-base">Kunci aktif ({apiKeys.length})</h2>
            <ul className="mt-2 divide-y divide-line text-sm">
              {apiKeys.map((k) => (
                <li key={k.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                  <div>
                    <p className="font-medium">{k.nama}</p>
                    <p className="muted text-xs font-mono">{k.kunci.slice(0, 12)}••••{k.kunci.slice(-4)} · dibuat {new Date(k.dibuat).toLocaleDateString('id-ID')}</p>
                  </div>
                  <button className="btn-ghost btn-sm text-red-600" onClick={() => cabut(k.id)}>Cabut</button>
                </li>
              ))}
              {apiKeys.length === 0 && <li className="muted py-2 text-xs">Belum ada kunci.</li>}
            </ul>
          </div>
        </div>
      )}

      {tab === 'Notifikasi' && (
        <div className="card-pad space-y-3">
          <h2 className="h-title text-base">Notifikasi push</h2>
          {[['chat', 'Pesan AI & konsultasi'], ['grup', 'Pesan grup diskusi'], ['proyek', 'Status proyek & pemeriksaan'], ['affiliate', 'Komisi affiliate']].map(([k, label]) => (
            <label key={k} className="flex items-center justify-between rounded-xl border border-line px-3 py-2 text-sm">
              <span>{label}</span>
              <input type="checkbox" checked={!!notif[k]} onChange={(e) => simpanNotif(k, e.target.checked)} />
            </label>
          ))}
          <button className="btn-primary btn-sm" onClick={aktifkanPush}>Aktifkan push di perangkat ini</button>
          <button className="btn-ghost btn-sm" onClick={async () => { await fetch('/api/push/tes', { method: 'POST' }); toast('Notifikasi uji dikirim.', 'ok'); }}>Kirim notifikasi uji</button>
          <p className="muted text-xs">VAPID Web Push. Notifikasi tetap masuk meski tab ditutup (setelah izin diberikan).</p>
        </div>
      )}

      {tab === 'Tampilan' && (
        <div className="card-pad space-y-3">
          <h2 className="h-title text-base">Tema antarmuka</h2>
          <div className="flex gap-2">
            <button className="btn-ghost btn-sm" onClick={() => gantiTema('terang')}>☀️ Terang</button>
            <button className="btn-ghost btn-sm" onClick={() => gantiTema('gelap')}>🌙 Gelap</button>
          </div>
          <p className="muted text-xs">Preferensi disimpan di localStorage dengan kunci <code>mantra-tema</code>.</p>
          <div className="border-t border-line pt-3">
            <h3 className="text-sm font-semibold">Keamanan</h3>
            <ul className="muted mt-1 list-disc space-y-1 pl-4 text-xs">
              <li>Sesi berlaku 30 hari, cookie HttpOnly + Secure (produksi).</li>
              <li>Login dilindungi Turnstile dan rate-limit per IP.</li>
              <li>Kunci API dapat dicabut kapan saja.</li>
            </ul>
            <a href="/api/auth/signout" className="btn-ghost btn-sm mt-3 inline-block text-red-600">Keluar dari akun</a>
          </div>
        </div>
      )}
    </div>
  );
}