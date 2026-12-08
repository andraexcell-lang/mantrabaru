import { tanyaAi, alirkanAi } from '../src/lib/ai-provider.js';

const mati = { // sengaja salah: server tak ada → harus dilewati
  aktif: true, penyedia: 'kustom', baseUrl: 'http://127.0.0.1:9999/v1', model: 'mati', apiKey: '', butuhKunci: false,
  suhu: 0.4, maxToken: 400, timeoutMs: 4000, namaKunci: 'KUNCI-MATI',
};
const kena402 = { // salah kunci → 401 dari stub? stub selalu 200; pakai baseUrl tokenharbor dengan kunci palsu
  aktif: true, penyedia: 'kustom', baseUrl: 'https://tokenharbor.ai/v1', model: 'deepseek-v4.1-flash', apiKey: 'thk_live_palsu',
  butuhKunci: true, suhu: 0.4, maxToken: 60, timeoutMs: 30000, namaKunci: 'KUNCI-KENA-LIMIT',
};
const hidup = {
  aktif: true, penyedia: 'kustom', baseUrl: 'http://127.0.0.1:8787/v1', model: 'stub-akademik', apiKey: '', butuhKunci: false,
  suhu: 0.4, maxToken: 900, timeoutMs: 30000, namaKunci: 'KUNCI-HIDUP',
};

console.log('=== 1) tanyaAi dengan urutan [mati, kena-limit, hidup] ===');
const r = await tanyaAi([mati, kena402, hidup], { sistem: 'uji', prompt: 'Tulis paragraf singkat tentang motivasi kerja.' });
console.log('ok:', r.ok, '| dipakai:', r.namaKunci || r.model, '| cadangan ke-', r.cadangan);
console.log('panjang jawaban:', (r.teks || '').length, '| ms:', r.ms);
console.log('percobaan:');
for (const p of r.percobaan || []) console.log('   -', p.nama, '→', p.ok ? 'BERHASIL' : `GAGAL (${p.status || '-'}) ${String(p.galat).slice(0, 60)}`);

console.log('\n=== 2) alirkanAi (streaming) dengan urutan sama ===');
let n = 0;
let total = '';
const t0 = Date.now();
for await (const pot of alirkanAi([mati, kena402, hidup], { sistem: 'uji', prompt: 'Tulis 2 paragraf tentang budaya organisasi.' })) {
  n++;
  total += pot;
}
console.log('potongan:', n, '| total karakter:', total.length, '| ms:', Date.now() - t0);
console.log('cuplikan:', total.slice(0, 120).replace(/\s+/g, ' '));

console.log('\n=== 3) semua kunci mati → pesan gabungan ===');
const r2 = await tanyaAi([mati, { ...mati, namaKunci: 'MATI-2', baseUrl: 'http://127.0.0.1:9998/v1' }], { prompt: 'hai' });
console.log('ok:', r2.ok);
console.log('galat:', r2.galat);
console.log('jumlah percobaan:', (r2.percobaan || []).length);