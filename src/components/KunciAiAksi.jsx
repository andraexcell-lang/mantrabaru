'use client';
// ============================================================================
// Panel "Banyak Kunci AI (Fallback)" — dipakai /dashboard/admin/ai.
//  • Tambah/ubah/hapus kunci AI: nama, penyedia, Base URL, model, API key, prioritas.
//  • Urutan percobaan: kunci UTAMA dulu → lalu kunci tambahan menurut prioritas.
//    Bila satu kunci kena limit (401/402/429/jaringan), sistem otomatis pindah
//    ke kunci berikutnya (lihat jalurAi() + fallback di src/lib/ai-provider.js).
//  • Tombol "Uji" mencoba satu kunci secara langsung (tanpa mengubah urutan).
// Kunci asli TIDAK pernah dikirim ke browser — hanya versi tersamar (••••).
// ============================================================================
import { useEffect, useState } from 'react';
import {
  daftarKunciAiAction,
  simpanKunciAiAction,
  hapusKunciAiAction,
  aktifKunciAiAction,
  ujiKunciAiAction,
  daftarModelAiAction,
} from '@/server/actions/ai';
import { toast } from '@/components/Toaster';

const KOSONG = { id: '', nama: '', penyedia: 'kustom', baseUrl: '', model: '', apiKey: '', aktif: true, prioritas: 100 };

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] leading-snug text-muted-fg">{hint}</span> : null}
    </label>
  );
}

export default function KunciAiAksi({ awal = [], penyedia = [] }) {
  const [kunci, setKunci] = useState(awal);
  const [f, setF] = useState(KOSONG);
  const [sibuk, setSibuk] = useState('');
  const [modelList, setModelList] = useState([]);
  const [uji, setUji] = useState(null);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const info = penyedia.find((p) => p.id === f.penyedia) || {};

  useEffect(() => {
    // muat ulang daftar dari server sekali agar sinkron dengan db
    daftarKunciAiAction().then((r) => { if (r?.ok) setKunci(r.kunci); });
  }, []);

  function gantiPenyedia(id) {
    const p = penyedia.find((x) => x.id === id) || {};
    setF((s) => ({ ...s, penyedia: id, baseUrl: p.baseUrl || s.baseUrl, model: p.model || s.model }));
    setModelList([]);
  }

  function ubah(baris) {
    setF({
      id: baris.utama ? 'utama' : baris.id,
      nama: baris.nama || '',
      penyedia: baris.penyedia || 'kustom',
      baseUrl: baris.baseUrl || '',
      model: baris.model || '',
      apiKey: '',
      aktif: baris.aktif !== false,
      prioritas: baris.prioritas ?? 100,
    });
    setUji(null);
    toast('Data kunci dimuat ke formulir — ubah lalu klik Simpan.', 'ok');
  }

  async function ambilModel() {
    setSibuk('model');
    const r = await daftarModelAiAction({ baseUrl: f.baseUrl, apiKey: f.apiKey, penyedia: f.penyedia });
    setSibuk('');
    if (!r?.ok) { toast(r?.galat || 'Daftar model tidak bisa diambil.', 'error'); return; }
    setModelList(r.model || []);
    toast(`${r.jumlah} model ditemukan — pilih dari kolom "Nama model".`, 'ok');
  }

  async function simpan(e) {
    e.preventDefault();
    if (!f.baseUrl || !f.model) { toast('Base URL dan nama model wajib diisi.', 'error'); return; }
    setSibuk('simpan');
    const fd = new FormData();
    fd.set('id', f.id);
    fd.set('nama', f.nama);
    fd.set('penyedia', f.penyedia);
    fd.set('baseUrl', f.baseUrl);
    fd.set('model', f.model);
    if (f.apiKey) fd.set('apiKey', f.apiKey);
    if (f.aktif) fd.set('aktif', 'on');
    fd.set('prioritas', String(f.prioritas));
    const r = await simpanKunciAiAction(fd);
    setSibuk('');
    if (!r?.ok) { toast(r.galat || 'Gagal menyimpan kunci.', 'error'); return; }
    setKunci(r.kunci || []);
    setF(KOSONG);
    setModelList([]);
    toast(`${r.pesan} Jalur fallback sekarang ${r.jalur} kunci.`, 'ok');
  }

  async function hapus(id) {
    setSibuk('hapus-' + id);
    const r = await hapusKunciAiAction({ id });
    setSibuk('');
    if (r?.ok) { setKunci(r.kunci || []); toast(r.pesan, 'ok'); } else toast(r.galat, 'error');
  }

  async function alihkan(baris) {
    const id = baris.utama ? 'utama' : baris.id;
    if (baris.utama) return;
    setSibuk('aktif-' + id);
    const r = await aktifKunciAiAction({ id, aktif: baris.aktif === false });
    setSibuk('');
    if (r?.ok) { setKunci(r.kunci || []); toast(r.pesan, 'ok'); } else toast(r.galat, 'error');
  }

  async function ujiSatu(baris) {
    const id = baris.utama ? 'utama' : baris.id;
    setSibuk('uji-' + id);
    const r = await ujiKunciAiAction({ id });
    setSibuk('');
    if (r?.kunci) setKunci(r.kunci);
    setUji({ id, ...r });
    toast(r.pesan, r.ok ? 'ok' : 'error');
  }

  const siap = kunci.filter((k) => k.siap && k.aktif).length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-line bg-secondary/60 p-3 text-[11px] leading-relaxed text-muted-fg">
        <b className="text-brand-dark">Anti-limit otomatis:</b> sistem mencoba kunci sesuai urutan <b>Prioritas</b> (kunci utama nomor 0).
        Bila sebuah kunci menjawab <b>401/402/429</b> (kunci ditolak, saldo habis, kuota penuh) atau server tidak bisa dihubungi,
        permintaan <b>otomatis dialihkan</b> ke kunci berikutnya. Kunci yang belum siap (kurang Base URL/model/kunci) dilewati.
        Saat ini <b>{siap}</b> kunci siap di jalur fallback.
      </div>

      {/* ---------- Formulir ---------- */}
      <section className="rounded-card border border-line bg-card p-4">
        <h3 className="font-heading text-sm font-bold text-brand-dark">{f.id ? (f.id === 'utama' ? 'Ubah kunci utama' : 'Ubah kunci tambahan') : 'Tambah kunci AI baru'}</h3>
        <form onSubmit={simpan} className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field label="Nama kunci" hint="Bebas, untuk membedakan (mis. TokenHarbor akun kantor).">
            <input className="field" value={f.nama} onChange={(e) => set('nama', e.target.value)} placeholder="mis. TokenHarbor #2" />
          </Field>

          <Field label="Penyedia" hint={info.catatan || ''}>
            <select className="field" value={f.penyedia} onChange={(e) => gantiPenyedia(e.target.value)}>
              {penyedia.map((p) => <option key={p.id} value={p.id}>{p.nama}</option>)}
            </select>
          </Field>

          <Field label="Base URL (OpenAI-compatible)">
            <input className="field" value={f.baseUrl} onChange={(e) => set('baseUrl', e.target.value)} placeholder="https://tokenharbor.ai/v1" />
          </Field>

          <div className="block">
            <span className="label">Nama model</span>
            <div className="flex items-center gap-2">
              <input className="field" list="model-ai-kunci" value={f.model} onChange={(e) => set('model', e.target.value)} placeholder="mis. deepseek-v4.1-flash" />
              <button type="button" className="btn-ghost btn-sm shrink-0" onClick={ambilModel} disabled={sibuk === 'model'}>
                {sibuk === 'model' ? 'Memuat…' : '⇩ Ambil daftar model'}
              </button>
            </div>
            <datalist id="model-ai-kunci">{modelList.map((m) => <option key={m} value={m} />)}</datalist>
            {modelList.length ? <span className="mt-1 block text-[11px] text-muted-fg">{modelList.length} model terbaca.</span> : null}
          </div>

          <Field label="API key" hint={f.id === 'utama' ? 'Biarkan kosong bila tidak ingin mengubah kunci utama.' : 'Kunci baru disimpan di .data/db.json (tidak masuk repo).'}>
            <input className="field" type="password" name="apiKeyAiBaru" autoComplete="new-password" value={f.apiKey} onChange={(e) => set('apiKey', e.target.value)} placeholder="thk_live_… / sk-…" />
          </Field>

          <Field label="Prioritas" hint="Angka lebih kecil = dicoba lebih dulu (1, 2, 3, …).">
            <input type="number" min="1" max="999" className="field" value={f.prioritas} onChange={(e) => set('prioritas', e.target.value)} />
          </Field>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 rounded border-line" checked={f.aktif} onChange={(e) => set('aktif', e.target.checked)} />
            <span className="text-sm text-brand-dark">Aktifkan kunci ini di jalur fallback</span>
          </label>

          <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
            <button type="submit" className="btn-primary btn-sm" disabled={sibuk === 'simpan'}>{sibuk === 'simpan' ? 'Menyimpan…' : (f.id ? 'Simpan perubahan' : 'Tambah kunci')}</button>
            {f.id ? <button type="button" className="btn-ghost btn-sm" onClick={() => { setF(KOSONG); setModelList([]); setUji(null); }}>Batal</button> : null}
          </div>
        </form>

        {uji ? (
          <div className={`mt-3 rounded-xl border p-3 text-xs ${uji.ok ? 'border-emerald-300 bg-emerald-50 text-emerald-800' : 'border-red-300 bg-red-50 text-red-800'}`}>
            <p className="font-semibold">{uji.ok ? '✅ Kunci ini bekerja' : '❌ Kunci ini gagal'}</p>
            <p className="mt-1">{uji.ok ? <>Model <b>{uji.model}</b> · {uji.ms} ms</> : uji.galat}</p>
            {uji.jawaban ? <p className="mt-1 italic text-[11px]">“{uji.jawaban}”</p> : null}
          </div>
        ) : null}
      </section>

      {/* ---------- Tabel kunci ---------- */}
      <section className="overflow-hidden rounded-card border border-line bg-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-xs">
            <thead className="bg-secondary text-left text-[11px] uppercase tracking-wide text-muted">
              <tr>
                <th className="px-3 py-2">Prioritas</th>
                <th className="px-3 py-2">Nama & penyedia</th>
                <th className="px-3 py-2">Model</th>
                <th className="px-3 py-2">Kunci</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {kunci.map((k) => (
                <tr key={k.utama ? 'utama' : k.id} className="border-t border-line align-top">
                  <td className="px-3 py-2 tabular-nums text-muted-fg">{k.utama ? '0 (utama)' : k.prioritas}</td>
                  <td className="px-3 py-2">
                    <p className="font-semibold text-brand-dark">{k.nama}</p>
                    <p className="text-[11px] text-muted-fg">{k.penyediaNama}<br />{k.baseUrl}</p>
                  </td>
                  <td className="px-3 py-2 text-brand-dark">{k.model || '—'}</td>
                  <td className="px-3 py-2 font-mono text-[11px] text-muted-fg">{k.tersamar || <span className="text-amber-600">belum ada</span>}</td>
                  <td className="px-3 py-2">
                    <span className={`badge-${k.siap && k.aktif ? 'green' : 'gray'}`}>{k.siap && k.aktif ? 'siap' : (k.aktif ? 'belum siap' : 'nonaktif')}</span>
                    {k.statusTerakhir ? <p className="mt-1 max-w-[220px] text-[11px] text-muted-fg">{k.statusTerakhir}</p> : null}
                    {!k.siap && k.alasan ? <p className="mt-1 max-w-[220px] text-[11px] text-muted-fg">{k.alasan}</p> : null}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap justify-end gap-1.5">
                      <button type="button" className="btn-ghost btn-xs" onClick={() => ujiSatu(k)} disabled={sibuk === 'uji-' + (k.utama ? 'utama' : k.id)}>Uji</button>
                      <button type="button" className="btn-ghost btn-xs" onClick={() => ubah(k)}>Ubah</button>
                      {!k.utama ? (
                        <>
                          <button type="button" className="btn-ghost btn-xs" onClick={() => alihkan(k)} disabled={sibuk === 'aktif-' + k.id}>{k.aktif ? 'Matikan' : 'Aktifkan'}</button>
                          <button type="button" className="btn-ghost btn-xs text-red-600" onClick={() => hapus(k.id)} disabled={sibuk === 'hapus-' + k.id}>Hapus</button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}