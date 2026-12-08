// Uji beberapa nama model pada penyedia user (tokenharbor) untuk cari yang jalan.
import { readFileSync } from 'node:fs';
import { konfigDari, tanyaAi } from '../src/lib/ai-provider.js';

const db = JSON.parse(readFileSync('.data/db.json', 'utf8'));
const base = konfigDari(db);
const kunci = base.apiKey;

const kandidat = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ['deepseek-v4.1-flash', 'deepseek-chat', 'deepseek-v4.1', 'gpt-4o-mini'];

// Coba daftar model (beberapa penyedia tidak menyediakan /models)
for (const path of ['/models', '/models?type=llm']) {
  try {
    const r = await fetch(`${base.baseUrl}${path}`, { headers: { Authorization: `Bearer ${kunci}` }, signal: AbortSignal.timeout(15000) });
    console.log(`GET ${path} → ${r.status}`);
    if (r.ok) {
      const j = await r.json();
      const id = (j.data || j.models || []).map((m) => m.id || m.name).filter(Boolean);
      console.log('model tersedia (' + id.length + '):', id.slice(0, 40).join(', '));
      break;
    }
  } catch (e) { console.log(`GET ${path} gagal: ${e.message}`); }
}
console.log('============================');

for (const m of kandidat) {
  const konfig = { ...base, aktif: true, model: m };
  try {
    const r = await tanyaAi(konfig, { sistem: 'Jawab sangat singkat.', prompt: 'Balas: OK. Lalu sebutkan nama modelmu.', maxToken: 60, suhu: 0 });
    const teks = String(r.teks || r.error || '').replace(/\s+/g, ' ');
    console.log(`[${r.ok ? 'OK ' : 'X  '}] ${m}  →  ${teks.slice(0, 130)}  ${r.ms ? '(' + r.ms + ' ms)' : ''}`);
  } catch (e) {
    console.log(`[X  ] ${m}  →  ${String(e.message).slice(0, 130)}`);
  }
}
