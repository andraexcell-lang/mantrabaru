// Uji kedua kunci TokenHarbor (utama + entri "TOKEN HARBOR 2"): daftar model + satu panggilan chat ringan.
import fs from 'node:fs';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const daftar = [
  { nama: 'UTAMA (db.ai)', baseUrl: db.ai.baseUrl, apiKey: db.ai.apiKey, model: db.ai.model },
  { nama: 'TOKEN HARBOR 2', baseUrl: 'https://tokenharbor.ai/v1', apiKey: (db.aiKunci.find((k) => k.nama === 'TOKEN HARBOR 2') || {}).apiKey, model: (db.aiKunci.find((k) => k.nama === 'TOKEN HARBOR 2') || {}).model },
];

for (const k of daftar) {
  const pendek = `${(k.apiKey || '').slice(0, 12)}…${(k.apiKey || '').slice(-4)}`;
  console.log(`\n== ${k.nama} (${pendek}) model=${k.model}`);
  try {
    const r1 = await fetch(`${k.baseUrl}/models`, { headers: { Authorization: `Bearer ${k.apiKey}` }, signal: AbortSignal.timeout(20000) });
    const j1 = await r1.json().catch(() => ({}));
    console.log('  /models →', r1.status, Array.isArray(j1.data) ? `${j1.data.length} model` : JSON.stringify(j1).slice(0, 120));
  } catch (e) {
    console.log('  /models → GAGAL', String(e?.message || e).slice(0, 100));
  }
  try {
    const t0 = Date.now();
    const r2 = await fetch(`${k.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${k.apiKey}` },
      body: JSON.stringify({ model: k.model.replace(/:free$/, ''), messages: [{ role: 'user', content: 'Balas satu kata: siap' }], max_tokens: 12 }),
      signal: AbortSignal.timeout(40000),
    });
    const t = await r2.text();
    console.log(`  chat (${Date.now() - t0} ms) →`, r2.status, t.replace(/\s+/g, ' ').slice(0, 220));
    if (r2.status === 200) {
      // ulangi dengan akhiran :free bila ada, untuk lihat bedanya
      const r3 = await fetch(`${k.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${k.apiKey}` },
        body: JSON.stringify({ model: k.model, messages: [{ role: 'user', content: 'hi' }], max_tokens: 8 }),
        signal: AbortSignal.timeout(40000),
      });
      console.log('  chat (varian tersimpan) →', r3.status, (await r3.text()).replace(/\s+/g, ' ').slice(0, 200));
    }
  } catch (e) {
    console.log('  chat → GAGAL', String(e?.message || e).slice(0, 120));
  }
}