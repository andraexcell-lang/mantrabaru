import { getDb } from '@/lib/db.js';
import { konfigPublik, PENYEDIA, alasanBelumSiap, konfigDari, ringkasKunci, jalurAi } from '@/lib/ai-provider';
import { ringkasPemakaian } from '@/lib/ai-log';
import { StatCard, Judul, Badge, Kosong } from '@/components/AdminUi';
import PengaturanAiAksi from '@/components/PengaturanAiAksi';
import KunciAiAksi from '@/components/KunciAiAksi';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — AI' };

const JAM = (iso) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });
  } catch {
    return iso;
  }
};

export default async function AdminAiPage() {
  const db = getDb();
  const publik = konfigPublik(db);
  const konfig = konfigDari(db);
  const ringkas = ringkasPemakaian(db);
  const log = db.ai?.log || [];
  const daftarProyek = (db.proyek || []).slice(0, 25).map((p) => ({ id: p.id, judul: p.judul }));
  const jumlahReferensi = Object.values(db.referensiProyek || {}).reduce((a, v) => a + (Array.isArray(v) ? v.length : 0), 0);
  const kunci = ringkasKunci(db);
  const jumlahJalur = jalurAi(db).length;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Status Mesin AI"
          nilai={publik.siap ? 'AKTIF' : 'MATI'}
          sub={publik.siap ? `${publik.penyediaNama} · ${konfig.model}` : alasanBelumSiap(konfig)}
          ikon="sparkles"
          warna={publik.siap ? 'hijau' : 'merah'}
        />
        <StatCard label="Panggilan AI" nilai={ringkas.panggilan} sub={`${ringkas.gagal} gagal · terakhir ${JAM(ringkas.terakhir)}`} ikon="trending-up" warna="biru" />
        <StatCard label="Token Terpakai" nilai={ringkas.token.toLocaleString('id-ID')} sub="masuk + keluar (perkiraan pada streaming)" ikon="coins" warna="ungu" />
        <StatCard label="Referensi RAG" nilai={jumlahReferensi.toLocaleString('id-ID')} sub="tersimpan di proyek (nyata + DOI)" ikon="book-open" warna="emas" />
        <StatCard label="Jalur Fallback Kunci AI" nilai={`${jumlahJalur} kunci`} sub={`${kunci.filter((k) => k.aktif && k.siap).length} aktif & siap · dialihkan otomatis saat limit`} ikon="list-checks" warna={jumlahJalur > 1 ? 'hijau' : 'slate'} />
      </div>

      <section className="card-pad">
        <Judul
          ikon="settings"
          judul="Mesin AI (Provider OpenAI-compatible)"
          sub="Atur penyedia, API key, dan model yang menulis naskah. Bila dimatikan, replika kembali memakai mesin template deterministik."
          aksi={<Badge warna={publik.siap ? 'hijau' : 'abu'}>{publik.siap ? 'AI siap' : 'AI nonaktif'}</Badge>}
        />
        <div className="mt-3">
          <PengaturanAiAksi awal={publik} penyedia={PENYEDIA} daftarProyek={daftarProyek} />
        </div>
      </section>

      <section className="card-pad">
        <Judul
          ikon="list-checks"
          judul="Banyak Kunci AI — Sistem Fallback"
          sub="Tambahkan beberapa API key. Bila kunci ke-1 kena limit (401/402/429) atau server mati, permintaan otomatis dialihkan ke kunci berikutnya menurut Prioritas."
          aksi={<Badge warna={jumlahJalur > 1 ? 'hijau' : 'abu'}>{jumlahJalur} kunci di jalur</Badge>}
        />
        <div className="mt-3">
          <KunciAiAksi awal={kunci} penyedia={PENYEDIA} />
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="list-checks" judul="Petunjuk per Penyedia" sub="Pilih salah satu — semuanya lewat endpoint /v1/chat/completions yang sama." />
        </div>
        <div className="grid gap-px bg-line md:grid-cols-2">
          {PENYEDIA.map((p) => (
            <div key={p.id} className="bg-card p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-heading text-sm font-bold text-brand-dark">{p.nama}</span>
                <Badge warna={p.butuhKunci ? 'emas' : 'hijau'}>{p.butuhKunci ? 'butuh kunci' : 'tanpa kunci'}</Badge>
              </div>
              <p className="mt-1 text-[11px] text-muted-fg">{p.catatan}</p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-secondary p-2 text-[11px] leading-5 text-brand-dark">
{`baseUrl : ${p.baseUrl || '(isi sendiri)'}
model   : ${p.model || '(isi sendiri)'}`}
              </pre>
            </div>
          ))}
        </div>
        <div className="border-t border-line bg-secondary/60 px-4 py-3 text-[11px] leading-5 text-muted-fg">
          <b>Ollama (gratis, tanpa internet):</b> pasang dari ollama.com → buka Command Prompt → <code>ollama pull llama3.1</code> → pastikan
          <code> ollama serve</code> berjalan → pilih penyedia <b>Ollama</b> → klik <b>Uji sambungan</b>. Tanpa langganan API, naskah bab
          tetap bisa ditulis otomatis oleh model di PC ini. Kunci API hanya tersimpan di <code>.data/db.json</code> (tidak masuk repo) dan
          tidak pernah dikirim ke browser; variabel lingkungan <code>MR_AI_KEY</code>, <code>OPENAI_API_KEY</code>,
          <code> MR_AI_BASE_URL</code>, <code>MR_AI_MODEL</code> dipakai sebagai cadangan.
        </div>
        <div className="border-t border-line bg-secondary/60 px-4 py-3 text-[11px] leading-5 text-muted-fg">
          <b>Hasil analisis mantrariset.com (8 Des 2026):</b> kunci AI mereka <b>tidak pernah sampai ke browser</b> — semua panggilan
          model dilakukan di server, jadi tidak ada daftar provider/kunci yang bisa dipetakan dari halaman publik atau bundel JS.
          Satu-satunya “Kunci API” yang terlihat di dasbor live adalah <b>kunci perangkat</b> (<code>mtr_…</code>) untuk plugin Microsoft
          Word — sudah ditiru di <b>Pengaturan → Kunci API</b>. Karena itu daftar penyedia di atas adalah <b>peta penyedia yang bisa Anda
          tambahkan sendiri</b>: pilih penyedia → tempel kunci → <b>Ambil daftar model</b> → pilih model → <b>Uji sambungan</b> → <b>Simpan</b>.
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="border-b border-line px-4 py-3">
          <Judul ikon="history" judul="Log Pemakaian AI" sub={`${log.length} entri terakhir (maksimal 30) — model, token, kredit, dan status.`} />
        </div>
        {log.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-xs">
              <thead className="bg-secondary text-left text-[11px] uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-2">Waktu</th>
                  <th className="px-4 py-2">Jenis</th>
                  <th className="px-4 py-2">Model</th>
                  <th className="px-4 py-2">Sasaran</th>
                  <th className="px-4 py-2 text-right">Token</th>
                  <th className="px-4 py-2 text-right">Kredit</th>
                  <th className="px-4 py-2 text-right">Durasi</th>
                  <th className="px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {log.map((l) => (
                  <tr key={l.id} className="border-t border-line align-top">
                    <td className="whitespace-nowrap px-4 py-2 text-muted-fg">{JAM(l.at)}</td>
                    <td className="px-4 py-2"><span className="badge-gray">{l.jenis}</span></td>
                    <td className="px-4 py-2">
                      <p className="font-semibold text-brand-dark">{l.model || '—'}</p>
                      <p className="text-[11px] text-muted-fg">{l.penyedia}{l.penyediaUrl ? ` · ${l.penyediaUrl}` : ''}</p>
                    </td>
                    <td className="px-4 py-2">
                      <p className="max-w-[280px] truncate text-brand-dark" title={l.proyek}>{l.proyek || '—'}</p>
                      {l.sub ? <p className="text-[11px] text-muted-fg">{l.sub}</p> : null}
                    </td>
                    <td className="px-4 py-2 text-right tabular-nums">{(l.tokenMasuk || 0) + (l.tokenKeluar || 0)}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{l.kredit || 0}</td>
                    <td className="px-4 py-2 text-right tabular-nums">{l.ms ? `${(l.ms / 1000).toFixed(1)} s` : '—'}</td>
                    <td className="px-4 py-2">
                      <Badge warna={l.ok === false ? 'merah' : 'hijau'}>{l.ok === false ? 'gagal' : 'berhasil'}</Badge>
                      {l.catatan ? <p className="mt-1 max-w-[240px] text-[11px] text-muted-fg">{l.catatan}</p> : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-4">
            <Kosong>Belum ada pemakaian AI. Aktifkan penyedia lalu klik “Uji sambungan”.</Kosong>
          </div>
        )}
      </section>
    </div>
  );
}
