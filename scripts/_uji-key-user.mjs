// Uji API key yang diisi user di admin, memakai jalur kode aplikasi (ai-provider).
import { readFileSync } from 'node:fs';
import { konfigDari, aiSiap, alasanBelumSiap, tanyaAi, ujiAi, alirkanAi } from '../src/lib/ai-provider.js';

const db = JSON.parse(readFileSync('.data/db.json', 'utf8'));
const konfig = { ...konfigDari(db), aktif: true };
const kunci = konfig.apiKey || '';
const samar = kunci ? `${kunci.slice(0, 6)}••••${kunci.slice(-4)} (${kunci.length} char)` : '(kosong)';
console.log('penyedia :', konfig.penyedia, '| model:', konfig.model);
console.log('baseUrl  :', konfig.baseUrl);
console.log('kunci    :', samar);
console.log('aiSiap   :', aiSiap(konfig), alasanBelumSiap(konfig));
console.log('---');

// 1) Daftar model yang tersedia dari penyedia
try {
  const r = await fetch(`${konfig.baseUrl}/models`, { headers: { Authorization: `Bearer ${kunci}` } });
  console.log('GET /models →', r.status);
  if (r.ok) {
    const j = await r.json();
    const id = (j.data || []).map((m) => m.id);
    console.log('jumlah model:', id.length);
    console.log('contoh:', id.slice(0, 25).join(', '));
    console.log('model terpilih ada?', id.includes(konfig.model));
  } else {
    console.log('body:', (await r.text()).slice(0, 200));
  }
} catch (e) { console.log('GET /models gagal:', e.message); }
console.log('---');

// 2) Uji sambungan (persis tombol "Uji sambungan" di admin)
try {
  const u = await ujiAi(konfig);
  console.log('ujiAi →', JSON.stringify(u).slice(0, 400));
} catch (e) { console.log('ujiAi error:', e.message); }
console.log('---');

// 3) Non-stream tanyaAi
try {
  const r = await tanyaAi(konfig, { sistem: 'Jawab singkat.', prompt: 'Sebutkan nama modelmu dalam satu kalimat singkat.', maxToken: 80, suhu: 0 });
  console.log('tanyaAi ok:', r.ok, '| model:', r.model, '| ms:', r.ms);
  console.log('teks:', String(r.teks || r.error).replace(/\s+/g, ' ').slice(0, 200));
} catch (e) { console.log('tanyaAi error:', e.message); }
console.log('---');

// 4) Streaming (alirkanAi)
try {
  let n = 0; let t0 = Date.now(); let acc = '';
  for await (const bagian of alirkanAi(konfig, { sistem: 'Tulis satu paragraf.', prompt: 'Tulis satu paragraf singkat tentang motivasi kerja.' })) {
    n++; acc += bagian;
    if (n <= 3) process.stdout.write(`[${bagian.slice(0, 20)}]`);
  }
  console.log('\nstream potongan:', n, '| ms:', Date.now() - t0, '| chars:', acc.length);
} catch (e) { console.log('alirkanAi error:', e.message); }
