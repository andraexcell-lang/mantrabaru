'use client';
// ============================================================================
// Panel pengaturan AI (dipakai /dashboard/admin/ai).
//  • Form penyedia + API key (kunci tidak pernah dikirim balik ke browser,
//    hanya versi tersamar — lihat konfigPublik() di src/lib/ai-provider.js).
//  • Tombol "Uji sambungan" untuk memastikan key/model benar.
//  • Panel RAG: cari referensi NYATA (Crossref/Semantic Scholar/SINTA),
//    simpan ke proyek, dan verifikasi DOI dengan satu tombol.
// ============================================================================
import { useMemo, useState } from 'react';
import { simpanPengaturanAiAction, ujiAiAction, daftarModelAiAction, cariReferensiAiAction, verifikasiReferensiAiAction, hapusReferensiAiAction } from '@/server/actions/ai';
import { toast } from '@/components/Toaster';

const angka = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : d);

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-[11px] leading-snug text-muted-fg">{hint}</span> : null}
    </label>
  );
}

export default function PengaturanAiAksi({ awal, penyedia = [], daftarProyek = [] }) {
  const [f, setF] = useState({
    aktif: !!awal.aktif,
    penyedia: awal.penyedia || 'ollama',
    baseUrl: awal.baseUrl || '',
    model: awal.model || '',
    apiKey: '',
    hapusKunci: false,
    suhu: awal.suhu ?? 0.6,
    maxToken: awal.maxToken ?? 2600,
    minParagraf: awal.minParagraf ?? 4,
    pakaiRag: awal.pakaiRag !== false,
  });
  const [status, setStatus] = useState({ siap: !!awal.siap, alasan: awal.alasan || '', kunci: awal.apiKeyTersamar || '' });
  const [sibuk, setSibuk] = useState('');
  const [uji, setUji] = useState(null);
  const [modelList, setModelList] = useState([]);
  const [rag, setRag] = useState({ proyekId: daftarProyek[0]?.id || '', kueri: '', hasil: [], catatan: '', sibuk: false, pengguna: daftarProyek[0]?.judul || '' });

  const info = useMemo(() => penyedia.find((p) => p.id === f.penyedia) || penyedia[0] || {}, [f.penyedia, penyedia]);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));

  function gantiPenyedia(id) {
    const p = penyedia.find((x) => x.id === id);
    setF((s) => ({
      ...s,
      penyedia: id,
      baseUrl: p && id !== 'kustom' ? p.baseUrl : s.baseUrl,
      model: p && id !== 'kustom' ? p.model : s.model,
    }));
    setModelList([]);
  }

  async function simpan(e) {
    e.preventDefault();
    setSibuk('simpan');
    const fd = new FormData();
    fd.set('aktif', f.aktif ? 'on' : '');
    fd.set('penyedia', f.penyedia);
    fd.set('baseUrl', f.baseUrl);
    fd.set('model', f.model);
    if (f.apiKey) fd.set('apiKey', f.apiKey);
    if (f.hapusKunci) fd.set('hapusKunci', 'on');
    fd.set('suhu', String(angka(f.suhu, 0.6)));
    fd.set('maxToken', String(angka(f.maxToken, 2600)));
    fd.set('minParagraf', String(angka(f.minParagraf, 4)));
    if (f.pakaiRag) fd.set('pakaiRag', 'on');
    const r = await simpanPengaturanAiAction(fd);
    setSibuk('');
    if (!r?.ok) { toast('Gagal menyimpan pengaturan AI.', 'error'); return; }
    setF((s) => ({ ...s, apiKey: '', hapusKunci: false }));
    setStatus({ siap: r.siap, alasan: r.publik?.alasan || '', kunci: r.publik?.apiKeyTersamar || '' });
    toast(r.pesan, r.siap ? 'ok' : 'error');
  }

  async function ujiSambungan() {
    setSibuk('uji');
    const r = await ujiAiAction();
    setSibuk('');
    setUji(r);
    toast(r.ok ? r.pesan : r.galat, r.ok ? 'ok' : 'error');
  }

  async function ambilDaftarModel() {
    setSibuk('model');
    const r = await daftarModelAiAction({ baseUrl: f.baseUrl, apiKey: f.apiKey, penyedia: f.penyedia });
    setSibuk('');
    if (!r?.ok) { toast(r?.galat || 'Daftar model tidak bisa diambil.', 'error'); return; }
    setModelList(r.model || []);
    toast(`${r.jumlah} model ditemukan — klik kolom "Nama model" untuk memilih.`, 'ok');
  }

  async function cariReferensi() {
    if (!rag.proyekId) { toast('Pilih proyek dulu (atau buat proyek).', 'error'); return; }
    if (!rag.kueri.trim()) { toast('Tulis kata kunci pencarian.', 'error'); return; }
    setRag((s) => ({ ...s, sibuk: true }));
    const r = await cariReferensiAiAction({ proyekId: rag.proyekId, kueri: rag.kueri });
    setRag((s) => ({ ...s, sibuk: false, hasil: r.hasil || [], catatan: r.ok ? '' : r.galat || '' }));
    toast(r.ok ? `${r.hasil.length} referensi ditemukan & disimpan ke proyek.` : r.galat, r.ok ? 'ok' : 'error');
  }

  async function verifikasi(ref) {
    const r = await verifikasiReferensiAiAction({ proyekId: rag.proyekId, refId: ref.id });
    if (r.ok) {
      setRag((s) => ({ ...s, hasil: s.hasil.map((x) => (x.id === ref.id ? { ...x, terverifikasi: r.terverifikasi } : x)) }));
    }
    toast(r.pesan || r.galat, r.terverifikasi ? 'ok' : 'error');
  }

  async function buang(ref) {
    const r = await hapusReferensiAiAction({ proyekId: rag.proyekId, refId: ref.id });
    if (r.ok) setRag((s) => ({ ...s, hasil: s.hasil.filter((x) => x.id !== ref.id) }));
    toast(r.ok ? 'Referensi dibuang dari proyek.' : r.galat, r.ok ? 'ok' : 'error');
  }

  return (
    <div className="space-y-4">
      {/* ---------- Form penyedia ---------- */}
      <section className="card-pad">
        <form onSubmit={simpan} className="grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-2 sm:col-span-2">
            <input type="checkbox" className="size-4 rounded border-line" checked={f.aktif} onChange={(e) => set('aktif', e.target.checked)} />
            <span className="text-sm font-medium text-brand-dark">Aktifkan AI sungguhan untuk penulisan naskah</span>
          </label>

          <Field label="Penyedia" hint={info.catatan || ''}>
            <select className="field" value={f.penyedia} onChange={(e) => gantiPenyedia(e.target.value)}>
              {penyedia.map((p) => (
                <option key={p.id} value={p.id}>{p.nama}</option>
              ))}
            </select>
          </Field>

          <div className="block">
            <span className="label">Nama model</span>
            <div className="flex items-center gap-2">
              <input className="field" list="model-ai" value={f.model} onChange={(e) => set('model', e.target.value)} placeholder="mis. llama3.1 / gpt-4o-mini" />
              <button type="button" className="btn-ghost btn-sm shrink-0" onClick={ambilDaftarModel} disabled={sibuk === 'model'}>
                {sibuk === 'model' ? 'Memuat…' : '⇩ Ambil daftar model'}
              </button>
            </div>
            <datalist id="model-ai">
              {modelList.map((m) => <option key={m} value={m} />)}
            </datalist>
            <span className="mt-1 block text-[11px] leading-snug text-muted-fg">
              {modelList.length
                ? `${modelList.length} model terbaca — ketik atau pilih dari daftar.`
                : (info.butuhKunci ? 'Penyedia ini membutuhkan API key. Isi kunci dulu, lalu klik "Ambil daftar model".' : 'Umumnya tidak perlu API key (server lokal). Klik "Ambil daftar model" untuk melihat model terpasang.')}
            </span>
          </div>

          <Field label="Base URL (OpenAI-compatible)" hint="Harus berakhir tanpa garis miring, mis. https://api.openai.com/v1">
            <input className="field" value={f.baseUrl} onChange={(e) => set('baseUrl', e.target.value)} placeholder="http://127.0.0.1:11434/v1" />
          </Field>

          <Field label="API key" hint={status.kunci ? `Tersimpan: ${status.kunci} — biarkan kosong bila tidak ingin mengubah.` : 'Belum ada kunci tersimpan.'}>
            <input className="field" type="password" name="apiKeyAiUtama" autoComplete="new-password" value={f.apiKey} onChange={(e) => set('apiKey', e.target.value)} placeholder={status.kunci || 'sk-… (opsional untuk Ollama)'} />
          </Field>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 rounded border-line" checked={f.hapusKunci} onChange={(e) => set('hapusKunci', e.target.checked)} />
            <span className="text-sm text-brand-dark">Hapus kunci yang tersimpan</span>
          </label>

          <label className="flex items-center gap-2">
            <input type="checkbox" className="size-4 rounded border-line" checked={f.pakaiRag} onChange={(e) => set('pakaiRag', e.target.checked)} />
            <span className="text-sm text-brand-dark">Suntikkan referensi nyata (RAG) ke prompt</span>
          </label>

          <Field label={`Kreativitas (suhu) — ${Number(f.suhu).toFixed(1)}`} hint="0.2 = sangat faktual, 1.0 = lebih bebas. Disarankan 0.5–0.7.">
            <input type="range" min="0" max="1.5" step="0.1" className="w-full" value={f.suhu} onChange={(e) => set('suhu', Number(e.target.value))} />
          </Field>

          <Field label="Maksimum token jawaban" hint="1 token ≈ 4 karakter. Bab panjang biasanya 2.000–3.000 token.">
            <input type="number" min="200" max="16000" step="100" className="field" value={f.maxToken} onChange={(e) => set('maxToken', e.target.value)} />
          </Field>

          <Field label="Minimal paragraf per sub-bab" hint="Dipakai di dalam prompt (panjang minimal naskah).">
            <input type="number" min="1" max="12" className="field" value={f.minParagraf} onChange={(e) => set('minParagraf', e.target.value)} />
          </Field>

          <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
            <button type="submit" className="btn-primary btn-sm" disabled={sibuk === 'simpan'}>{sibuk === 'simpan' ? 'Menyimpan…' : 'Simpan pengaturan AI'}</button>
            <button type="button" className="btn-ghost btn-sm" onClick={ujiSambungan} disabled={sibuk === 'uji'}>{sibuk === 'uji' ? 'Menguji…' : '🔌 Uji sambungan'}</button>
            <span className={`badge-${status.siap ? 'green' : 'gray'}`}>{status.siap ? 'AI siap dipakai' : 'AI belum aktif'}</span>
            {!status.siap && status.alasan ? <span className="text-[11px] text-muted-fg">{status.alasan}</span> : null}
          </div>
        </form>

        {uji ? (
          <div className={`mt-3 rounded-xl border p-3 text-xs ${uji.ok ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200' : 'border-red-300 bg-red-50 text-red-800 dark:border-red-400/30 dark:bg-red-400/10 dark:text-red-200'}`}>
            <p className="font-semibold">{uji.ok ? '✅ Sambungan berhasil' : '❌ Sambungan gagal'}</p>
            {uji.ok ? (
              <>
                <p className="mt-1">Model: <b>{uji.model}</b> · {uji.ms} ms · token masuk {uji.token?.masuk || 0} / keluar {uji.token?.keluar || 0}</p>
                <p className="mt-1 italic">“{uji.jawaban}”</p>
              </>
            ) : (
              <p className="mt-1">{uji.galat}</p>
            )}
          </div>
        ) : null}
      </section>

      {/* ---------- Panel RAG ---------- */}
      <section className="card-pad">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,220px)_1fr_auto] sm:items-end">
          <label className="block">
            <span className="label">Proyek (tempat referensi disimpan)</span>
            <select className="field" value={rag.proyekId} onChange={(e) => setRag((s) => ({ ...s, proyekId: e.target.value, hasil: [] }))}>
              {daftarProyek.length ? daftarProyek.map((p) => <option key={p.id} value={p.id}>{p.judul.slice(0, 60)}</option>) : <option value="">(belum ada proyek)</option>}
            </select>
          </label>
          <label className="block">
            <span className="label">Kata kunci referensi (Crossref · OpenAlex · DOAJ · Semantic Scholar · SINTA)</span>
            <input className="field" value={rag.kueri} onChange={(e) => setRag((s) => ({ ...s, kueri: e.target.value }))} placeholder="mis. motivasi kerja kinerja pegawai" />
          </label>
          <button type="button" className="btn-dark btn-sm" onClick={cariReferensi} disabled={rag.sibuk}>{rag.sibuk ? 'Mencari…' : '🔎 Cari & simpan'}</button>
        </div>
        <p className="mt-2 text-[11px] text-muted-fg">
          Referensi hasil pencarian disimpan ke proyek lalu <b>disuntikkan ke prompt AI</b> — sehingga sitasi pada naskah hanya memakai sumber yang benar-benar ada.
          Bila internet mati, pencarian luar gagal dan naskah ditulis tanpa sitasi (bukan sitasi karangan).
        </p>

        {rag.catatan ? <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">{rag.catatan}</p> : null}

        {rag.hasil.length ? (
          <div className="mt-3 overflow-hidden rounded-xl border border-line">
            <table className="w-full text-xs">
              <thead className="bg-secondary text-left text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-3 py-2">Judul & penulis</th>
                  <th className="px-3 py-2">Sumber</th>
                  <th className="px-3 py-2">DOI</th>
                  <th className="px-3 py-2 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rag.hasil.map((r) => (
                  <tr key={r.id} className="border-t border-line align-top">
                    <td className="px-3 py-2">
                      <p className="font-semibold text-brand-dark">{r.judul}</p>
                      <p className="text-[11px] text-muted-fg">{r.penulis} ({r.tahun || 'n.d.'}) · {r.jurnal || '—'}</p>
                    </td>
                    <td className="px-3 py-2"><span className="badge-blue">{r.sumber}</span></td>
                    <td className="px-3 py-2">
                      {r.doi ? (
                        <span className={r.terverifikasi ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-fg'}>
                          {r.terverifikasi ? '✅ ' : ''}{r.doi}
                        </span>
                      ) : <span className="text-muted-fg">—</span>}
                    </td>
                    <td className="px-3 py-2 text-right">
                      <button type="button" className="btn-ghost btn-sm" onClick={() => verifikasi(r)} disabled={!r.doi}>Verifikasi</button>
                      <button type="button" className="btn-ghost btn-sm" onClick={() => buang(r)}>Buang</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>
    </div>
  );
}
