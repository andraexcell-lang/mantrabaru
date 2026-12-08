// Uji lapisan provider AI secara langsung (tanpa Next.js): tanyaAi (non-stream) + ujiAi.
// Jalankan:  node scripts/_uji-provider.mjs     (butuh stub di port 8787)
import { tanyaAi, ujiAi, aiSiap, konfigDari } from '../src/lib/ai-provider.js';

const konfig = konfigDari({ ai: { aktif: true, penyedia: 'kustom', baseUrl: 'http://127.0.0.1:8787/v1', model: 'stub-akademik', apiKey: '' } });
console.log('aiSiap:', aiSiap(konfig), '| baseUrl:', konfig.baseUrl, '| model:', konfig.model);

const r = await tanyaAi(konfig, {
  sistem: 'Anda penulis akademik.',
  prompt: 'Judul: Pengaruh Motivasi Kerja terhadap Kinerja Pegawai\nDAFTAR REFERENSI:\n1. Hasibuan, M. (2019). Manajemen Sumber Daya Manusia. Bumi Aksara. doi:10.1000/x',
});
console.log('tanyaAi → ok:', r.ok, '| model:', r.model, '| ms:', r.ms, '| token:', JSON.stringify(r.token));
console.log('cuplikan:', String(r.teks || r.error).slice(0, 160).replace(/\n/g, ' '));

const u = await ujiAi(konfig);
console.log('ujiAi  → ok:', u.ok, '| ms:', u.ms, '| cuplikan:', String(u.cuplikan || u.error || '').slice(0, 120));
