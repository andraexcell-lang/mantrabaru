import { getDb, saveDb, now } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { langgananAktif, potongKredit, refund } from '@/lib/kredit';
import { biayaBab } from '@/lib/harga';
import { alirkanAi, jalurAi } from '@/lib/ai-provider';
import { rapikanNaskahAi, hitungKata, hitungParagraf } from '@/lib/prompt-naskah';
import { catatLogAi, perkiraToken } from '@/lib/ai-log';
import { susunPromptSubbab, susunTugas } from '@/lib/ai-naskah';
import { metaTugas } from '@/lib/prompt-mesin';

export const dynamic = 'force-dynamic';
// Streaming butuh runtime Node (bukan edge) karena menulis ke .data/db.json.
export const runtime = 'nodejs';

const j = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
export const PENANDA = { META: '[[MANTRA-META]]', SELESAI: '[[MANTRA-SELESAI]]', GALAT: '[[MANTRA-GALAT]]' };

/**
 * POST /api/ai/generate
 * Body: { proyekId, bab, subId?, arahan? }
 * Mengembalikan text/plain yang mengalir per potongan token (SSE penyedia
 * diterjemahkan menjadi teks biasa). Baris penanda:
 *   [[MANTRA-META]]{...}      → informasi biaya/model di awal
 *   [[MANTRA-SELESAI]]{...}   → ringkasan akhir (kata, paragraf)
 *   [[MANTRA-GALAT]] pesan    → bila gagal (kredit otomatis dikembalikan)
 */
export async function POST(req) {
  const user = await getCurrentUser();
  if (!user) return j({ ok: false, error: 'Belum masuk.' }, 401);

  const body = await req.json().catch(() => ({}));
  const { proyekId = '', bab = 1, subId = '', arahan = '', tugas = 'subbab', data = {} } = body || {};
  const m = metaTugas(tugas);
  // Tulis naskah (sub-bab/bab) memakai kredit per bab; alat bantu AI gratis.
  const berbayar = tugas === 'subbab' || tugas === 'bab';

  const db = getDb();
  const p = db.proyek.find((x) => x.id === proyekId && (x.userId === user.id || user.role === 'admin'));
  if (!p) return j({ ok: false, error: 'Proyek tidak ditemukan.' }, 404);
  const b = p.bab.find((x) => String(x.nomor) === String(bab)) || p.bab[0];
  if (!b) return j({ ok: false, error: 'Bab tidak ditemukan.' }, 404);
  const s = (subId ? b.sub.find((x) => x.id === subId) : null) || b.sub.find((x) => x.status === 'kosong') || b.sub[0];
  if (!s) return j({ ok: false, error: 'Sub-bab tidak ditemukan.' }, 404);

  const gerbang = langgananAktif(user.id);
  if (!gerbang.aktif && gerbang.langganan) {
    return j({ ok: false, error: `Masa langganan berakhir — ${gerbang.alasan}`, code: 'LANGGANAN_BERAKHIR' }, 402);
  }

  const siapkan = tugas === 'subbab'
    ? susunPromptSubbab({ db, proyek: p, bab: b.nomor, sub: s.judul, arahan })
    : susunTugas({ db, proyek: p, tugas, bab: b.nomor, sub: s.judul, arahan, data: { ...data, subbab: (b.sub || []).map((x) => x.judul) } });
  const { konfig, jalur, sistem, prompt, referensi, siap, alasan } = siapkan;
  if (!siap || !jalur.length) return j({ ok: false, error: alasan || 'AI belum siap. Atur di /dashboard/admin/ai.', code: 'AI_BELUM_SIAP' }, 400);

  // Kredit dipotong SEKALI per bab (sub-bab berikutnya di bab yang sama gratis).
  const babSudahDibayar = b.sub.some((x) => x.status !== 'kosong');
  const biaya = !berbayar ? 0 : babSudahDibayar ? 0 : biayaBab(b.nomor);
  if (biaya > 0) {
    try { potongKredit(user.id, biaya, `Tulis AI (stream) ${b.judul} — ${s.judul}`); }
    catch (e) { return j({ ok: false, error: e.message, code: 'KREDIT_KURANG' }, 402); }
  }

  const encoder = new TextEncoder();
  const mulai = Date.now();
  const stream = new ReadableStream({
    async start(controller) {
      const kirim = (teks) => controller.enqueue(encoder.encode(teks));
      kirim(`${PENANDA.META}${JSON.stringify({ tugas: m.id, nama: m.nama, penyedia: konfig.penyedia, model: konfig.model, kunci: jalur.length, biaya, referensi: referensi.length, sub: s.judul, bab: b.nomor })}\n`);
      let akumulasi = '';
      try {
        for await (const bagian of alirkanAi(jalur, { sistem, prompt })) {
          akumulasi += bagian;
          kirim(bagian);
        }
        const konten = rapikanNaskahAi(akumulasi);
        if (!konten) throw new Error('Model mengembalikan isi kosong. Coba lagi atau ganti model.');
        if (berbayar && hitungKata(konten) < 40) throw new Error('Model mengembalikan isi terlalu pendek. Coba lagi atau ganti model.');

        // Hanya tugas "subbab" yang MENYIMPAN hasil ke naskah; tugas lain dikembalikan
        // ke pemanggil (dipakai panel alat bantu Studio / asisten).
        if (tugas === 'subbab') {
          s.konten = konten;
          s.status = 'draf';
          s.dibuat = now();
          s.sumber = 'ai';
          p.kreditTerpakai = (p.kreditTerpakai || 0) + biaya;
          p.diperbarui = now();
          const totalSub = p.bab.reduce((a, x) => a + x.sub.length, 0);
          p.progres = Math.round((p.bab.reduce((a, x) => a + x.sub.filter((y) => y.status !== 'kosong').length, 0) / totalSub) * 100);
          saveDb();
        }

        const kata = hitungKata(konten);
        const paragraf = hitungParagraf(konten);
        const token = perkiraToken(konten, prompt);
        catatLogAi(db, {
          jenis: `tugas:${m.id}` + (tugas === 'subbab' ? '-stream' : ''), penyedia: konfig.penyedia, model: konfig.model, penyediaUrl: konfig.baseUrl,
          pengguna: user.email, proyek: p.judul, sub: s.judul, tokenMasuk: token.masuk, tokenKeluar: token.keluar,
          kredit: biaya, kata, paragraf, ms: Date.now() - mulai,
        });
        saveDb();
        kirim(`\n${PENANDA.SELESAI}${JSON.stringify({ tugas: m.id, kata, paragraf, biaya, subId: s.id, status: tugas === 'subbab' ? 'draf' : 'alat', progres: p.progres, ms: Date.now() - mulai })}`);
      } catch (e) {
        const pesan = String(e?.message || e);
        if (biaya > 0) refund(user.id, biaya, 'Tulis AI gagal (stream) — kredit dikembalikan');
        catatLogAi(db, {
          jenis: `tugas:${m.id}` + (tugas === 'subbab' ? '-stream' : ''), penyedia: konfig.penyedia, model: konfig.model, penyediaUrl: konfig.baseUrl,
          pengguna: user.email, proyek: p.judul, sub: s.judul, kredit: 0, ok: false, catatan: pesan, ms: Date.now() - mulai,
        });
        saveDb();
        kirim(`\n${PENANDA.GALAT} ${pesan}`);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}
