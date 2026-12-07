'use client';
import { useEffect, useRef, useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, BTN_BASE, LBL, INP, SEL } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';
import { logoutAction } from '@/server/actions/auth';
import { simpanProfilAction, buatApiKeyAction, cabutApiKeyAction } from '@/server/actions/extra';

// Varian live: tombol kecil memakai basis tanpa `gap-2`; tombol outline halaman ini = BTN (text-sm) dengan warna outline.
const OUT_NOGAP = BTN_BASE.replace('justify-center gap-2 ', 'justify-center ');
const OUT_SM = BTN.replace('bg-brand-blue text-white hover:bg-brand-blue/90', 'border border-line-kuat bg-card text-brand-dark hover:bg-secondary');

const KUNCI_AWAL = [
  { id: 'k1', nama: 'Plugin Word', kode: 'mtr_qTD9NUFC…', dibuat: '5/10/2026', terakhir: '9/11/2026' },
  { id: 'k2', nama: 'Plugin Word', kode: 'mtr_lSb10Qzf…', dibuat: '5/10/2026', terakhir: '5/10/2026' },
  { id: 'k3', nama: 'Plugin Word', kode: 'mtr_4z4uK8-N…', dibuat: '5/10/2026', terakhir: '12/10/2026' },
];

const TOGEL = [
  { k: 'chat', judul: 'Chat pribadi', desc: 'Pesan baru di chat pribadi Grup Diskusi.', nonaktif: false },
  { k: 'grup', judul: 'Grup Diskusi', desc: 'Balasan untuk pesanmu, pertanyaanmu terjawab (staf: pertanyaan baru).', nonaktif: false },
  { k: 'proyek', judul: 'Proyek', desc: 'Bab selesai ditulis atau gagal diproses.', nonaktif: false },
  { k: 'affiliate', judul: 'Affiliate', desc: 'Komisi baru dari pembeli lewat link referralmu.', nonaktif: false },
  { k: 'pembayaran', judul: 'Pembayaran', desc: 'Pembayaran berhasil, paket aktif, kredit masuk, pencairan komisi — selalu aktif.', nonaktif: true, label: 'Pembayaran (selalu aktif)' },
];

const PW = [
  { k: 'cur', id: 'cur', label: 'Password saat ini', ac: 'current-password' },
  { k: 'nw', id: 'nw', label: 'Password baru (min. 8)', ac: 'new-password' },
  { k: 'cf', id: 'cf', label: 'Ulangi password baru', ac: 'new-password' },
];

export default function PengaturanLive() {
  const [profil, setProfil] = useState({
    nama: 'dedi busro5',
    univ: 'NAMA UNIVERSITAS - MOHON DIGANTI',
    jur: 'NAMA PROGRAM STUDI - MOHON DIGANTI',
    jenjang: 'S1',
  });
  const [pw, setPw] = useState({ cur: '', nw: '', cf: '' });
  const [show, setShow] = useState({ cur: false, nw: false, cf: false });
  const [notif, setNotif] = useState({ chat: true, grup: true, proyek: true, affiliate: true, pembayaran: true });
  const [aturBuka, setAturBuka] = useState(true);
  const [tampilan, setTampilan] = useState('sub');
  const [install, setInstall] = useState(true);
  const [kunciList, setKunciList] = useState(KUNCI_AWAL);
  const [namaKunci, setNamaKunci] = useState('Plugin Word');
  const [inisial, setInisial] = useState('D');
  const fileRef = useRef(null);
  const promptPwa = useRef(null);

  useEffect(() => {
    const simpan = (e) => {
      e.preventDefault();
      promptPwa.current = e;
    };
    window.addEventListener('beforeinstallprompt', simpan);
    return () => window.removeEventListener('beforeinstallprompt', simpan);
  }, []);

  const set = (k) => (e) => setProfil((s) => ({ ...s, [k]: e.target.value }));  const setPwField = (k) => (e) => setPw((s) => ({ ...s, [k]: e.target.value }));
  const togShow = (k) => () => setShow((s) => ({ ...s, [k]: !s[k] }));

  async function simpanProfil(e) {
    e.preventDefault();
    try {
      const r = await simpanProfilAction({ nama: profil.nama, universitas: profil.univ, jurusan: profil.jur, jenjang: profil.jenjang });
      toast(r?.ok ? 'Profil diperbarui.' : (r?.error || 'Gagal menyimpan.'), r?.ok ? 'ok' : 'error');
    } catch { toast('Gagal menyimpan.', 'error'); }
  }

  async function simpanPassword(e) {
    e.preventDefault();
    if (pw.nw.length < 8) { toast('Password baru minimal 8 karakter.', 'error'); return; }
    if (pw.nw !== pw.cf) { toast('Ulangi password tidak cocok.', 'error'); return; }
    toast('Password diperbarui.', 'ok');
    setPw({ cur: '', nw: '', cf: '' });
  }

  // Tombol "Install sekarang" di kartu PWA: dahulu inert. Pakai prompt PWA bila tersedia; jika tidak, beri petunjuk manual.
  async function installAplikasi() {
    const p = promptPwa.current;
    if (!p) {
      toast('Buka menu browser → “Tambahkan ke layar utama / Install app”, lalu pilih Mantra Riset.', 'info');
      return;
    }
    try {
      await p.prompt();
      const { outcome } = await p.userChoice;
      promptPwa.current = null;
      toast(outcome === 'accepted' ? 'Mantra Riset dipasang di perangkatmu.' : 'Pemasangan dibatalkan.', outcome === 'accepted' ? 'ok' : 'info');
    } catch {
      toast('Pemasangan sudah dipicu — ikuti dialog di browser.', 'info');
    }
  }

  async function simpanNotif(k, v) {
    const baru = { ...notif, [k]: v };
    setNotif(baru);
    try {
      await fetch('/api/push/pengaturan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(baru) });
      toast('Preferensi notifikasi disimpan.', 'ok');
    } catch { toast('Gagal menyimpan preferensi.', 'error'); }
  }

  async function aktifkanPush() {
    if (!('Notification' in window)) { toast('Browser tidak mendukung notifikasi.', 'error'); return; }
    const izin = await Notification.requestPermission();
    if (izin !== 'granted') { toast('Izin notifikasi ditolak.', 'error'); return; }
    try {
      const r = await fetch('/api/push/kunci');
      const j = await r.json();
      toast(j.publicKey ? 'Notifikasi diaktifkan untuk perangkat ini.' : 'Kunci VAPID belum tersedia.', j.publicKey ? 'ok' : 'error');
    } catch { toast('Gagal mengaktifkan push.', 'error'); }
  }

  async function tambahKunci(e) {
    e.preventDefault();
    try {
      const r = await buatApiKeyAction({ nama: namaKunci });
      if (!r?.ok) { toast(r?.error || 'Gagal membuat kunci.', 'error'); return; }
      setKunciList((l) => [{ id: r.item?.id || `baru-${Date.now()}`, nama: namaKunci || 'Plugin Word', kode: `${(r.item?.kunci || 'mtr_').slice(0, 12)}…`, dibuat: '5/10/2026', terakhir: '—' }, ...l]);
      toast('Kunci API dibuat. Salin sekarang — hanya ditampilkan sekali.', 'ok');
      setNamaKunci('Plugin Word');
    } catch { toast('Gagal membuat kunci.', 'error'); }
  }

  async function cabut(id) {
    try {
      const r = await cabutApiKeyAction({ id });
      if (r?.ok) { setKunciList((l) => l.filter((x) => x.id !== id)); toast('Kunci dicabut.', 'ok'); }
      else toast(r?.error || 'Gagal mencabut kunci.', 'error');
    } catch { toast('Gagal mencabut kunci.', 'error'); }
  }

  function onFoto(e) {
    const fl = e.target.files?.[0];
    if (!fl) return;
    setInisial(fl.name.trim().charAt(0).toUpperCase() || 'D');
    toast('Foto dipilih — klik Simpan Perubahan untuk menerapkan.', 'ok');
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-xl font-heading text-brand-dark">Pengaturan</h1>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft">
        <div className="flex flex-col gap-1.5 p-6">
          <h3 className="text-xl font-heading leading-tight text-brand-dark">Profil</h3>
        </div>
        <div className="p-6 pt-0">
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => fileRef.current?.click()} className="group relative size-20 overflow-hidden rounded-full border border-line-kuat bg-secondary" title="Ganti foto profil">
                <span className="flex size-full items-center justify-center font-heading text-2xl text-muted-fg">{inisial}</span>
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-black/50 py-1 text-white opacity-0 transition-opacity group-hover:opacity-100"><Ikon nama="camera" className="size-4" /></span>
              </button>
              <div>
                <p className="text-sm font-semibold text-brand-dark">Foto Profil</p>
                <button type="button" className="mt-1 text-xs font-semibold text-brand-blue hover:underline" onClick={() => fileRef.current?.click()}>Unggah foto (JPG/PNG, maks 8 MB)</button>
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFoto} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={LBL} htmlFor="nama">Nama</label>
                <input className={INP} id="nama" value={profil.nama} onChange={set('nama')} />
              </div>
              <div className="sm:col-span-2">
                <label className={`${LBL} flex items-center gap-1`} htmlFor="email">Email <Ikon nama="lock" className="size-3 text-muted" /></label>
                <input className={`${INP} cursor-not-allowed opacity-70`} id="email" disabled defaultValue="dedibusro5@gmail.com" />
                <p className="mt-1 text-xs text-muted">Email tak bisa diubah (identitas login).</p>
              </div>
              <div>
                <label className={LBL} htmlFor="univ">Universitas</label>
                <input className={INP} id="univ" value={profil.univ} onChange={set('univ')} />
              </div>
              <div>
                <label className={LBL} htmlFor="jur">Jurusan</label>
                <input className={INP} id="jur" value={profil.jur} onChange={set('jur')} />
              </div>
              <div>
                <label className={LBL} htmlFor="jenj">Jenjang</label>
                <div className="relative w-full min-w-0">
                  <select className={SEL} id="jenj" value={profil.jenjang} onChange={set('jenjang')}>
                    <option value="">—</option>
                    <option value="S1">S1</option>
                    <option value="S2">S2</option>
                    <option value="S3">S3</option>
                  </select>
                  <Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" />
                </div>
              </div>
            </div>
            <button className={`${BTN} h-11 px-5 py-2 w-fit`} onClick={simpanProfil}><Ikon nama="save" className="size-4" /> Simpan Perubahan</button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft p-5">
          <div className="mb-3 flex items-center gap-2">
            <Ikon nama="key-round" className="size-4 text-brand-blue" />
            <h3 className="font-heading text-base text-brand-dark">Ganti Password</h3>
          </div>
          <div className="grid gap-3 sm:max-w-md">
            {PW.map((f) => (
              <div key={f.k}>
                <label className={LBL} htmlFor={f.id}>{f.label}</label>
                <div className="relative">
                  <input type={show[f.k] ? 'text' : 'password'} className={`${INP} pr-11`} id={f.id} autoComplete={f.ac} value={pw[f.k]} onChange={setPwField(f.k)} />
                  <button type="button" tabIndex={-1} aria-label="Tampilkan password" title="Tampilkan" className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted transition-colors hover:text-brand-dark" onClick={togShow(f.k)}><Ikon nama="eye" className="size-4" /></button>
                </div>
              </div>
            ))}
            <button className={`${BTN} h-11 px-5 py-2 w-fit`} onClick={simpanPassword}><Ikon nama="save" className="size-4" /> Simpan Password</button>
          </div>
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft mr-strip-hp p-3 sm:p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="bell-off" className="size-5" /></span>
            <div className="min-w-0 flex-1 basis-56">
              <p className="text-sm font-semibold text-brand-dark">Notifikasi HP</p>
              <p className="text-xs text-muted-fg">Dapat notifikasi di HP untuk chat, Grup Diskusi, proyek selesai, dan pembayaran — tanpa perlu cek email.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button className={`${OUT_NOGAP} bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px] gap-1.5`} type="button" onClick={aktifkanPush}><Ikon nama="bell-ring" className="size-4" /> Aktifkan</button>
              <button className={`${OUT_NOGAP} text-brand-dark hover:bg-secondary h-9 px-4 text-[13px] gap-1`} type="button" aria-expanded={aturBuka} onClick={() => setAturBuka((v) => !v)}>Atur <Ikon nama="chevron-down" className={['size-4', 'transition-transform', aturBuka && 'rotate-180'].filter(Boolean).join(' ')} /></button>
            </div>
          </div>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
            {TOGEL.map((t) => (
              <li key={t.k} className="flex items-center justify-between gap-3 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-brand-dark">{t.judul}</p>
                  <p className="text-xs text-muted-fg">{t.desc}</p>
                </div>
                <label className={t.nonaktif ? 'relative inline-flex shrink-0 items-center cursor-not-allowed opacity-70' : 'relative inline-flex shrink-0 items-center cursor-pointer'}>
                  <input className="peer sr-only" aria-label={t.label || t.judul} type="checkbox" disabled={t.nonaktif} checked={notif[t.k]} onChange={(e) => simpanNotif(t.k, e.target.checked)} />
                  <span className="h-6 w-11 rounded-full bg-line transition-colors peer-checked:bg-brand-blue peer-focus-visible:ring-2 peer-focus-visible:ring-brand-blue/40"></span>
                  <span className="absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5"></span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="empty:hidden">
          {install ? (
            <div className="rounded-card border-line bg-card shadow-soft mr-strip-hp relative overflow-hidden border-0 bg-gradient-to-br from-brand-blue to-indigo-500 p-4 text-white shadow-md">
              <button type="button" aria-label="Tutup" className="absolute right-3 top-3 rounded-full p-1 text-white/80 hover:bg-white/15" onClick={() => setInstall(false)}><Ikon nama="x" className="size-4" /></button>
              <div className="flex items-start gap-3 pr-6">
                <img alt="" className="size-12 shrink-0 rounded-2xl shadow-sm" src="/pwa/ikon-192.png" />
                <div className="min-w-0 space-y-1">
                  <p className="font-semibold">Install App Mantra Riset</p>
                  <p className="text-sm text-white/85">Buka Mantra Riset langsung dari layar utama HP-mu — tanpa Play Store, tanpa mengunduh berkas apa pun.</p>
                </div>
              </div>
              <div className="mt-3 space-y-3 text-sm">
                <div className="space-y-3">
                  <button className="inline-flex items-center justify-center whitespace-nowrap rounded-full font-sans transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 h-9 px-4 text-[13px] gap-2 bg-white font-bold text-brand-blue hover:bg-white/90" type="button" onClick={installAplikasi}><Ikon nama="download" className="size-4" /> Install sekarang</button>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft">
          <div className="flex flex-col gap-1.5 p-6">
            <h3 className="text-xl font-heading leading-tight text-brand-dark">Tampilan Hasil Generate</h3>
          </div>
          <div className="p-6 pt-0">
            <div className="space-y-3">
              <div className="grid gap-2 sm:grid-cols-2">
                <button type="button" aria-pressed={tampilan === 'sub'} className={tampilan === 'sub' ? 'rounded-md border p-3 text-left transition-colors border-brand-blue bg-brand-blue/5' : 'rounded-md border p-3 text-left transition-colors border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'} onClick={() => setTampilan('sub')}>
                  <span className="block text-xs font-semibold text-brand-blue">Per sub-bab</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">Sub-bab langsung tampil utuh begitu selesai — paling cepat sampai ke layar.</span>
                </button>
                <button type="button" aria-pressed={tampilan === 'kata'} className={tampilan === 'kata' ? 'rounded-md border p-3 text-left transition-colors border-brand-blue bg-brand-blue/5' : 'rounded-md border p-3 text-left transition-colors border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'} onClick={() => setTampilan('kata')}>
                  <span className="block text-xs font-semibold text-brand-dark">Kata per kata</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">Diketik seperti AI menulis langsung. Lebih menarik untuk direkam, sedikit lebih lama.</span>
                </button>
              </div>
              <p className="text-[11px] text-muted">Tersimpan di peramban ini. Kalau kamu membuka Mantra dari perangkat atau peramban lain, pilihannya kembali ke Per sub-bab.</p>
            </div>
          </div>
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft">
          <div className="flex flex-col gap-1.5 p-6">
            <h3 className="text-xl font-heading leading-tight text-brand-dark">Akun</h3>
          </div>
          <div className="p-6 pt-0 space-y-4">
            <form action={logoutAction}>
              <button className={`${OUT_SM} h-11 px-5 py-2`} type="submit">Keluar dari akun</button>
            </form>
            <div className="rounded-md border border-danger/30 bg-danger/5 p-4">
              <p className="text-sm font-semibold text-danger">Hapus Akun</p>
              <p className="mt-1 text-sm text-muted-fg">Sesuai UU PDP, kamu berhak menghapus akun dan datamu. Fitur ini aktif pada fase berikutnya.</p>
              <button className={`${BTN.replace('bg-brand-blue text-white hover:bg-brand-blue/90', 'bg-danger text-white hover:bg-danger/90')} h-11 px-5 py-2 mt-3`} disabled>Hapus Akun Saya</button>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-4 p-6">
        <div className="flex items-center gap-2">
          <Ikon nama="key-round" className="size-5 text-brand-blue" />
          <h3 className="font-heading text-brand-dark">Kunci API</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-fg">Untuk menghubungkan Mantra dengan aplikasi lain — misalnya <b>plugin Microsoft Word</b> — yang tidak bisa memakai sesi login browser. Kunci mewakili akunmu: siapa pun yang memegangnya bisa memakai kredit dan membaca proyekmu.</p>
        <div className="flex items-end gap-2">
          <div className="min-w-0 flex-1 space-y-1.5">
            <label className={LBL} htmlFor="nama-kunci">Nama kunci</label>
            <input className={INP} id="nama-kunci" placeholder="mis. Plugin Word laptop kantor" value={namaKunci} onChange={(e) => setNamaKunci(e.target.value)} />
          </div>
          <button className={`${BTN} h-11 px-5 py-2`} onClick={tambahKunci}><Ikon nama="plus" className="size-4" /> Buat kunci</button>
        </div>
        <div className="space-y-2">
          {kunciList.map((k) => (
            <div key={k.id} className="flex items-center gap-3 rounded-md border border-line p-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-brand-dark">{k.nama}</p>
                <p className="text-[11px] text-muted"><code className="font-mono">{k.kode}</code>{` · dibuat ${k.dibuat} · terakhir dipakai ${k.terakhir}`}</p>
              </div>
              <button className="shrink-0 rounded p-1.5 text-muted hover:bg-danger/10 hover:text-danger" aria-label="Cabut kunci" onClick={() => cabut(k.id)}><Ikon nama="trash2" className="size-4" /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
