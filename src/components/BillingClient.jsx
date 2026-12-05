'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createQrisCheckoutAction, getQrisStatusAction, batalkanTransaksiAction } from '@/server/actions/billing';
import { toast } from '@/components/Toaster';
import { rp } from '@/lib/ui';

function KartuPaket({ p, pilih, aktif }) {
  return (
    <div className={`card p-4 ${aktif ? 'ring-2 ring-brand-blue' : ''}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{p.nama}</p>
          <p className="h-title text-lg">{p.durasi}</p>
        </div>
        {p.tier === 'profesor' && <span className="badge-gold">Populer</span>}
      </div>
      <p className="mt-2 h-title text-xl">{rp(p.harga)}</p>
      <p className="muted text-xs line-through">{rp(p.hargaCoret)}</p>
      <p className="mt-2 text-xs"><strong>{p.kredit + p.bonus} kredit</strong> ({p.kredit} + {p.bonus} bonus)</p>
      <ul className="muted mt-2 list-disc space-y-0.5 pl-4 text-xs">
        {(p.fitur || []).slice(0, 5).map((f) => <li key={f}>{f}</li>)}
      </ul>
      <button className="btn-primary btn-sm mt-3 w-full" onClick={() => pilih(p.id)}>Pilih paket</button>
    </div>
  );
}

export default function BillingClient({ paket = {}, topup = [], langganan }) {
  const [tier, setTier] = useState('mahasiswa');
  const [trx, setTrx] = useState(null);
  const [status, setStatus] = useState('');
  const [muat, setMuat] = useState(false);
  const router = useRouter();

  const daftar = Object.values(paket).filter((p) => p.tier === tier);

  async function beli(paketId) {
    setMuat(true);
    const r = await createQrisCheckoutAction({ paketId });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal membuat transaksi.', 'error'); return; }
    setTrx(r.transaksi); setStatus('menunggu');
  }
  async function beliTopup(topupId) {
    setMuat(true);
    const r = await createQrisCheckoutAction({ topupId });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal membuat transaksi.', 'error'); return; }
    setTrx(r.transaksi); setStatus('menunggu');
  }

  useEffect(() => {
    if (!trx || status !== 'menunggu') return;
    const t = setInterval(async () => {
      const r = await getQrisStatusAction({ orderId: trx.orderId });
      if (r.ok && r.status !== 'menunggu') {
        setStatus(r.status);
        if (r.status === 'berhasil') { toast('Pembayaran diterima. Paket & kredit aktif.', 'ok'); router.refresh(); }
      }
    }, 5000);
    return () => clearInterval(t);
  }, [trx, status]);

  async function simulasi() {
    const r = await getQrisStatusAction({ orderId: trx.orderId, simulate: true });
    if (r.ok) { setStatus(r.status); toast('Pembayaran disimulasikan: berhasil.', 'ok'); router.refresh(); }
  }
  async function batal() {
    const r = await batalkanTransaksiAction({ orderId: trx.orderId });
    if (r.ok) { setTrx(null); setStatus(''); toast('Transaksi dibatalkan.', 'ok'); router.refresh(); }
    else toast(r.error, 'error');
  }

  return (
    <div>
      {langganan && (
        <div className="card-pad mb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Langganan aktif</p>
              <p className="h-title text-lg">{langganan.nama}</p>
              <p className="muted text-xs">Aktif s.d. {new Date(langganan.sampai).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <span className="badge-green">aktif</span>
          </div>
        </div>
      )}

      <div className="mb-3 flex gap-2">
        {['mahasiswa', 'profesor', 'university'].map((t) => (
          <button key={t} className={`btn-sm ${tier === t ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setTier(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {daftar.map((p) => <KartuPaket key={p.id} p={p} pilih={beli} aktif={langganan?.paketId === p.id} />)}
      </div>

      <h2 className="h-title mt-6 text-base">Top-up & perpanjangan</h2>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {topup.map((t) => (
          <div key={t.id} className="card flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-semibold">{t.nama}</p>
              <p className="muted text-xs">{t.kredit ? `${t.kredit} kredit` : 'Tanpa kredit'} · +{t.hari} hari{t.maks ? ` · maks ${t.maks}×` : ''}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{rp(t.harga)}</p>
              <button className="btn-ghost btn-sm mt-1" onClick={() => beliTopup(t.id)} disabled={muat}>Beli</button>
            </div>
          </div>
        ))}
      </div>

      {trx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-card p-5 shadow-lift">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Pembayaran QRIS</p>
                <p className="h-title text-lg">{trx.detail}</p>
                <p className="muted text-xs">Order {trx.orderId}</p>
              </div>
              <button className="btn-ghost btn-sm" onClick={() => { setTrx(null); setStatus(''); }}>✕</button>
            </div>

            {status === 'menunggu' ? (
              <>
                <div className="mt-4 flex justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={trx.qr} alt="QRIS" className="h-56 w-56 rounded-xl border border-line" />
                </div>
                <p className="mt-3 text-center text-sm">Total: <strong>{rp(trx.nominal)}</strong></p>
                <p className="muted text-center text-xs">Termasuk kode unik {rp(trx.kodeUnik)} · bayar sebelum {new Date(trx.kadaluarsa).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</p>
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary btn-sm flex-1" onClick={simulasi}>Simulasikan bayar</button>
                  <button className="btn-ghost btn-sm" onClick={batal}>Batalkan</button>
                </div>
                <p className="muted mt-3 text-center text-[11px]">Status diperiksa otomatis setiap 5 detik (polling).</p>
              </>
            ) : (
              <div className="mt-6 text-center">
                <p className="text-4xl">{status === 'berhasil' ? '✅' : '⚠️'}</p>
                <p className="mt-2 font-semibold">{status === 'berhasil' ? 'Pembayaran berhasil' : 'Transaksi ' + status}</p>
                <p className="muted text-xs">{status === 'berhasil' ? 'Paket dan kredit sudah ditambahkan ke akun Anda.' : 'Silakan buat transaksi baru.'}</p>
                <button className="btn-primary btn-sm mt-4" onClick={() => { setTrx(null); setStatus(''); }}>Tutup</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}