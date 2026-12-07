'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Ikon from './Ikon';
import { tanyaAsistenPanelAction, nilaiAsistenAction, kirimKeluhanAction } from '@/server/actions/asisten';

const CONTOH = [
  'Kenapa lampiran skripsi saya tidak muncul?',
  'Kenapa saya tidak bisa login di HP lain?',
  'Bab 4 saya kok tidak ada sitasinya?',
  'Sisa kredit saya berapa?',
];
const KATEGORI = [
  { nilai: 'hasil', label: 'Hasil tulisannya bermasalah' },
  { nilai: 'generate', label: 'Generate gagal / macet' },
  { nilai: 'pembayaran', label: 'Pembayaran & paket' },
  { nilai: 'login', label: 'Tidak bisa masuk akun' },
  { nilai: 'lainnya', label: 'Lainnya' },
];

export default function AsistenPanel() {
  const [buka, setBuka] = useState(false);
  const [teks, setTeks] = useState('');
  const [memuat, setMemuat] = useState(false);
  const [jawab, setJawab] = useState(null);
  const [riwayat, setRiwayat] = useState([]);
  const [galat, setGalat] = useState(null);
  const [nilai, setNilai] = useState(null);
  const [mode, setMode] = useState('tanya');
  const [kategori, setKategori] = useState('hasil');
  const [keluhanTeks, setKeluhanTeks] = useState('');
  const [tiket, setTiket] = useState(null);

  // Kontrak dengan floating toolbar seleksi teks Studio: teks terpilih langsung
  // masuk ke kotak tanya panel ini lalu panelnya dibuka.
  useEffect(() => {
    const onTanya = (e) => {
      const isi = String(e?.detail?.teks || '').slice(0, 600);
      if (!isi) return;
      setMode('tanya');
      setJawab(null);
      setGalat(null);
      setTeks(isi);
      setBuka(true);
    };
    window.addEventListener('mr-tanya', onTanya);
    return () => window.removeEventListener('mr-tanya', onTanya);
  }, []);

  async function kirim() {
    const e = keluhanTeks.trim();
    if (e.length < 10 || memuat) return;
    setMemuat(true);
    setGalat(null);
    const a = await kirimKeluhanAction(kategori, e).catch(() => null);
    setMemuat(false);
    if (a?.ok) {
      setTiket(a.tiket ?? null);
      setKeluhanTeks('');
    } else {
      setGalat(
        a?.error === 'PENDEK'
          ? 'Tolong jelaskan sedikit lebih panjang supaya bisa kami telusuri.'
          : a?.error === 'RATE_LIMIT'
            ? 'Sudah beberapa keluhan terkirim. Tunggu sebentar ya.'
            : 'Gagal mengirim. Coba lagi sebentar lagi.',
      );
    }
  }

  async function tanya(q) {
    const a = q.trim();
    if (a.length < 3 || memuat) return;
    setMemuat(true);
    setGalat(null);
    setJawab(null);
    setNilai(null);
    const t = await tanyaAsistenPanelAction(a, riwayat).catch(() => null);
    setMemuat(false);
    if (t?.ok) {
      setJawab({ teks: t.jawaban ?? '', tautan: t.tautan ?? [], chatId: t.chatId });
      setRiwayat((r) => [...r, { peran: 'user', teks: a }, { peran: 'ai', teks: (t.jawaban ?? '').slice(0, 400) }].slice(-6));
    } else {
      setGalat(
        t?.error === 'RATE_LIMIT'
          ? 'Terlalu banyak pertanyaan. Coba lagi sebentar lagi.'
          : t?.error === 'AUTH'
            ? 'Sesi habis — muat ulang halaman.'
            : 'Maaf, sedang tidak bisa menjawab. Coba lagi sebentar lagi.',
      );
    }
  }

  async function nilaiJawab(g) {
    if (!jawab?.chatId || nilai !== null) return;
    setNilai(g);
    await nilaiAsistenAction(jawab.chatId, g).catch(() => {});
  }

  if (!buka) {
    return (
      <button
        onClick={() => setBuka(true)}
        title="Tanya tentang proyek & akunmu"
        aria-label="Buka asisten"
        className="mr-apung fixed bottom-20 right-4 z-40 flex size-12 items-center justify-center rounded-full bg-brand-blue text-white shadow-lg transition hover:brightness-110 lg:bottom-24 lg:right-6"
      >
        <Ikon nama="message-circle-question" className="size-6" />
      </button>
    );
  }

  return (
    <div className="mr-apung fixed bottom-20 right-4 z-40 flex max-h-[70vh] w-[min(23rem,calc(100vw-2rem))] flex-col rounded-lg border border-line-kuat bg-card shadow-xl lg:bottom-24 lg:right-6">
      <div className="shrink-0 border-b border-line">
        <div className="flex items-center justify-between px-4 pb-2 pt-3">
          <p className="font-heading text-sm text-brand-dark">Bantuan</p>
          <button onClick={() => setBuka(false)} aria-label="Tutup" className="text-muted-fg hover:text-brand-dark">
            <Ikon nama="x" className="size-4" />
          </button>
        </div>
        <div className="flex gap-1 px-3 pb-2">
          {[['tanya', 'Tanya'], ['adu', 'Adukan masalah']].map(([v, label]) => (
            <button
              key={v}
              onClick={() => { setMode(v); setGalat(null); }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${mode === v ? 'bg-brand-blue text-white' : 'text-muted-fg hover:text-brand-dark'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'adu' ? (
        <div className="flex flex-1 flex-col overflow-y-auto p-4">
          {tiket ? (
            <>
              <p className="text-sm leading-relaxed text-brand-dark">
                Keluhanmu sudah kami terima dengan nomor <b>#{tiket}</b>. Tim kami membacanya dan akan menindaklanjuti. Sebutkan nomor itu bila kamu menghubungi admin lewat WhatsApp.
              </p>
              <button onClick={() => { setTiket(null); setMode('tanya'); }} className="mt-4 self-start text-xs font-semibold text-brand-blue underline underline-offset-2">
                Kirim keluhan lain
              </button>
            </>
          ) : (
            <>
              <p className="text-xs leading-relaxed text-muted-fg">
                Ceritakan masalahnya. <b>Keadaan akun & proyekmu ikut terkirim otomatis</b>, jadi kamu tak perlu menjelaskan paket, kredit, atau bab mana yang bermasalah.
              </p>
              <select value={kategori} onChange={(e) => setKategori(e.target.value)} className="mt-3 h-9 rounded-md border border-line-kuat bg-card px-2 text-sm text-brand-dark">
                {KATEGORI.map((k) => (
                  <option key={k.nilai} value={k.nilai}>{k.label}</option>
                ))}
              </select>
              <textarea
                value={keluhanTeks}
                onChange={(e) => setKeluhanTeks(e.target.value)}
                maxLength={2000}
                rows={5}
                placeholder="Contoh: Bab 4 saya sudah digenerate 3x tapi tabelnya selalu kosong…"
                className="mt-2 flex-1 resize-none rounded-md border border-line-kuat bg-card p-3 text-sm text-brand-dark placeholder:text-muted-fg"
              />
              {galat && <p className="mt-2 text-xs text-danger">{galat}</p>}
              <button
                onClick={() => void kirim()}
                disabled={memuat || keluhanTeks.trim().length < 10}
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-md bg-brand-blue px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
              >
                {memuat ? <><Ikon nama="loader-circle" className="size-4 animate-spin" /> Mengirim…</> : <><Ikon nama="send" className="size-4" /> Kirim keluhan</>}
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4">
          {!jawab && !memuat && !galat && (
            <>
              <p className="text-xs leading-relaxed text-muted-fg">
                Asisten ini membaca keadaan <b>akun & proyekmu sendiri</b> — jadi jawabannya sesuai keadaanmu, bukan panduan umum.
              </p>
              <div className="mt-3 space-y-1.5">
                {CONTOH.map((c) => (
                  <button
                    key={c}
                    onClick={() => { setTeks(c); tanya(c); }}
                    className="block w-full rounded-md border border-line-kuat bg-surface-2 px-3 py-2 text-left text-xs text-brand-dark hover:border-brand-blue/50"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </>
          )}
          {memuat && (
            <p className="flex items-center gap-2 text-sm text-muted-fg">
              <Ikon nama="loader-circle" className="size-4 animate-spin" /> Memeriksa keadaan proyekmu…
            </p>
          )}
          {galat && <p className="text-sm text-danger">{galat}</p>}
          {jawab && (
            <>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-brand-dark">{jawab.teks}</p>
              {jawab.tautan.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {jawab.tautan.map((t) => (
                    <Link key={t.href} href={t.href} className="rounded-md bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white">
                      {t.label}
                    </Link>
                  ))}
                </div>
              )}
              {jawab.chatId && (
                <div className="mt-4 flex items-center gap-2 border-t border-line pt-3">
                  {nilai === null ? (
                    <>
                      <span className="text-xs text-muted-fg">Terjawab?</span>
                      <button onClick={() => nilaiJawab(true)} aria-label="Terjawab" className="rounded-md border border-line-kuat p-1.5 text-muted-fg hover:border-success hover:text-success">
                        <Ikon nama="thumbs-up" className="size-3.5" />
                      </button>
                      <button onClick={() => nilaiJawab(false)} aria-label="Belum terjawab" className="rounded-md border border-line-kuat p-1.5 text-muted-fg hover:border-danger hover:text-danger">
                        <Ikon nama="thumbs-down" className="size-3.5" />
                      </button>
                    </>
                  ) : (
                    <span className="text-xs text-muted-fg">{nilai ? 'Terima kasih.' : 'Maaf belum membantu — hubungi admin lewat tombol WhatsApp di bawah.'}</span>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {mode === 'tanya' && (
        <form onSubmit={(e) => { e.preventDefault(); tanya(teks); }} className="flex shrink-0 items-center gap-2 border-t border-line p-3">
          <input
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            maxLength={600}
            placeholder="Tulis pertanyaanmu…"
            className="h-9 flex-1 rounded-md border border-line-kuat bg-card px-3 text-sm text-brand-dark placeholder:text-muted-fg"
          />
          <button type="submit" disabled={memuat || teks.trim().length < 3} aria-label="Kirim" className="flex size-9 shrink-0 items-center justify-center rounded-md bg-brand-blue text-white disabled:opacity-40">
            <Ikon nama="send" className="size-4" />
          </button>
        </form>
      )}
    </div>
  );
}
