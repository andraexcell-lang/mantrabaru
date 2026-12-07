'use client';
import { useEffect, useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

// Replika markup live: docs/live-capture/banding2/dashboard__member__affiliate.html
const BANKS = [
  ['BCA', 'BCA'], ['BNI', 'BNI'], ['BRI', 'BRI'], ['MANDIRI', 'Mandiri'],
  ['BSI', 'Bank Syariah Indonesia (BSI)'], ['CIMB', 'CIMB Niaga'], ['PERMATA', 'Permata'],
  ['DANAMON', 'Danamon'], ['BTN', 'BTN'], ['MEGA', 'Bank Mega'], ['PANIN', 'Panin'], ['OCBC', 'OCBC NISP'],
];
const BULAN_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const BTN1 = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';

export default function AffiliateLive({ data }) {
  const [af, setAf] = useState(data);
  const [muat, setMuat] = useState(false);
  const [klik, setKlik] = useState(0);
  const [bank, setBank] = useState(af?.rekening?.bank || 'BCA');
  const [no, setNo] = useState(af?.rekening?.no || '');
  const [pemilik, setPemilik] = useState(af?.rekening?.nama || '');
  const [berbagiOK, setBerbagiOK] = useState(false);

  useEffect(() => {
    setBerbagiOK(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const link = af ? `https://mantrariset.com/paket?ref=${af.kode}` : '';
  const adaRek = !!(af?.rekening?.no && af?.rekening?.nama);
  const bulan = new Date();
  const labelBulan = `${BULAN_ID[bulan.getMonth()]} ${bulan.getFullYear()}`;

  async function aktifkan() {
    setMuat(true);
    try {
      const r = await fetch('/api/affiliate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aksi: 'aktifkan' }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal mengaktifkan affiliate.', 'error'); return; }
      setAf(j.data);
      toast('Akun affiliate aktif.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  async function salin() {
    try { await navigator.clipboard.writeText(link); setKlik((k) => k + 1); toast('Link referral disalin.', 'ok'); }
    catch { toast('Gagal menyalin. Salin manual ya.', 'error'); }
  }

  async function bagikan() {
    try {
      if (navigator.share) { await navigator.share({ title: 'Mantra Riset', text: 'Coba Mantra Riset — dari skripsi sampai artikel jurnal.', url: link }); setKlik((k) => k + 1); }
      else { await salin(); }
    } catch { /* dibatalkan pengguna */ }
  }

  async function simpanRekening() {
    if (!no.trim() || !pemilik.trim()) { toast('Isi nomor rekening dan nama pemilik.', 'error'); return; }
    setMuat(true);
    try {
      const r = await fetch('/api/affiliate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aksi: 'rekening', rekening: { bank, no: no.trim(), nama: pemilik.trim() } }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal menyimpan rekening.', 'error'); return; }
      setAf(j.data);
      toast('Rekening tersimpan.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  const Stat = ({ ikon, label, nilai, tone }) => (
    <div className="rounded-card border-kotak border-line bg-card shadow-soft flex items-center gap-3 p-4">
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}><Ikon nama={ikon} className="size-5" /></span>
      <div className="min-w-0">
        <p className="text-xs text-muted-fg">{label}</p>
        <p className="font-heading text-lg tabular-nums text-brand-dark">{nilai}</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-heading text-brand-dark">Program Affiliate</h1>
          <p className="mt-1 text-muted-fg">Ajak orang lain berlangganan dan dapatkan komisi. Komisi saat ini:{' '}<span className="font-semibold text-brand-dark">10% per transaksi referral</span>.</p>
        </div>

        {af ? (
          <>
            <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-6">
              <p className="text-sm font-semibold text-brand-dark">Link Referralmu</p>
              <div className="flex flex-wrap gap-2">
                <input readOnly value={link} className="h-11 min-w-0 flex-1 basis-full rounded-md border border-line-kuat bg-secondary px-3 text-sm text-brand-dark sm:basis-auto" />
                <button type="button" onClick={salin} className={`${BTN1} border border-line-kuat bg-card text-brand-dark hover:bg-secondary h-11 px-5 py-2 flex-1 sm:flex-none`}><Ikon nama="copy" className="size-4" />Salin</button>
                <button type="button" onClick={bagikan} className={`${BTN1} bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2 flex-1 sm:flex-none`}><Ikon nama="share2" className="size-4" />Bagikan</button>
              </div>
              <p className="text-xs text-muted">Kode referral: <span className="font-semibold">{af.kode}</span></p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Stat ikon="trending-up" label="Omset Bulan Ini" nilai={rupiah(af.omsetBulan)} tone="bg-brand-blue/10 text-brand-blue" />
              <Stat ikon="wallet" label="Total Komisi" nilai={rupiah(af.komisi)} tone="bg-success/10 text-success" />
              <Stat ikon="users" label="Pengguna Terdaftar" nilai={af.pendaftar || 0} tone="bg-brand-blue/10 text-brand-blue" />
            </div>

            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4 sm:p-6">
              <h2 className="font-heading text-brand-dark">Omset &amp; Komisi per Bulan</h2>
              <p className="mb-3 mt-0.5 text-xs text-muted">Omset = total pembayaran dari pengguna yang kamu ajak. Komisi = bagianmu dari omset itu.</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
                    <th className="py-2 pr-2 font-medium">Bulan</th>
                    <th className="hidden px-2 py-2 text-right font-medium sm:table-cell">Transaksi</th>
                    <th className="px-2 py-2 text-right font-medium">Omset</th>
                    <th className="py-2 pl-2 text-right font-medium">Komisi</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line/60 last:border-0">
                    <td className="py-2 pr-2 text-brand-dark">{labelBulan}<span className="ml-1 text-[11px] text-muted">(berjalan)</span></td>
                    <td className="hidden px-2 py-2 text-right tabular-nums text-muted-fg sm:table-cell">—</td>
                    <td className="px-2 py-2 text-right font-semibold tabular-nums text-brand-blue">—</td>
                    <td className="py-2 pl-2 text-right tabular-nums text-success">—</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-6">
              <h2 className="mb-3 font-heading text-brand-dark">Riwayat Komisi</h2>
              <p className="py-6 text-center text-sm text-muted">Belum ada komisi. Komisi masuk saat referralmu berlangganan.</p>
            </div>

            <div className="space-y-4">
              <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-muted"><Ikon nama="wallet" className="size-3.5" /> Saldo dapat ditarik</p>
                  <p className="mt-1 font-heading text-2xl text-brand-dark">{rupiah(af.saldo)}</p>
                  <p className="mt-0.5 text-xs text-muted-fg">Penarikan minimal {rupiah(50000)} · biaya admin {rupiah(2500)} per penarikan.</p>
                </div>
                <button type="button" disabled={!adaRek || (af.saldo || 0) < 50000} className={`${BTN1} bg-ai text-white hover:bg-ai/90 h-11 px-5 py-2`}><Ikon nama="arrow-down-to-line" className="size-4" /> Tarik Saldo</button>
              </div>
              {!adaRek && <p className="text-xs text-amber-700 dark:text-amber-300">⚠️ Isi data rekening di bawah dulu sebelum bisa menarik.</p>}

              <div className="rounded-card border-kotak border-line bg-card shadow-soft p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Ikon nama="landmark" className="size-4 text-brand-blue" />
                  <h3 className="font-heading text-base text-brand-dark">Pengaturan Pembayaran (Rekening)</h3>
                </div>
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-sm font-medium text-brand-dark">Bank</label>
                      <select value={bank} onChange={(e) => setBank(e.target.value)} className="h-11 w-full rounded-md border border-line-kuat bg-card px-3 text-sm text-brand-dark">
                        {BANKS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-medium text-brand-dark">Nomor Rekening</label>
                      <input value={no} onChange={(e) => setNo(e.target.value)} placeholder="1234567890" inputMode="numeric" className="h-11 w-full rounded-md border border-line-kuat px-3 text-sm text-brand-dark" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-brand-dark">Nama Pemilik Rekening</label>
                    <input value={pemilik} onChange={(e) => setPemilik(e.target.value)} placeholder="Sesuai buku tabungan" className="h-11 w-full rounded-md border border-line-kuat px-3 text-sm text-brand-dark" />
                    <p className="mt-1 text-xs text-muted">Pastikan nama &amp; nomor rekening BENAR — dana ditransfer ke rekening ini.</p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={simpanRekening} disabled={muat} className={`${BTN1} bg-brand-blue text-white hover:bg-brand-blue/90 h-11 px-5 py-2`}>Simpan Rekening</button>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="gift" className="size-6" /></span>
            <p className="max-w-sm text-muted-fg">Aktifkan akun affiliate-mu untuk mendapatkan link referral unik.</p>
            <button className={`${BTN} h-11 px-5 py-2`} onClick={aktifkan} disabled={muat}><Ikon nama="gift" className="size-4" />Aktifkan Affiliate</button>
          </div>
        )}
      </div>
    </div>
  );
}
