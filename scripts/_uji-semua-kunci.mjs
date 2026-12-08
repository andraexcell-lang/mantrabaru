// Bersihkan entri uji sementara + uji semua kunci TokenHarbor (model :free vs berbayar).
import fs from 'node:fs';
const path = '.data/db.json';
const db = JSON.parse(fs.readFileSync(path, 'utf8'));
db.aiKunci = (db.aiKunci || []).filter((k) => k.id !== 'ak-uji-stub');
fs.writeFileSync(path, JSON.stringify(db, null, 2));
console.log('entri uji dihapus. sisa:', db.aiKunci.map((k) => k.nama).join(' | '));

const kandidat = [
  { nama: 'UTAMA (db.ai)', baseUrl: db.ai.baseUrl, apiKey: db.ai.apiKey },
  ...db.aiKunci.map((k) => ({ nama: k.nama, baseUrl: k.baseUrl, apiKey: k.apiKey })),
];

const model = ['deepseek-v4.1-flash', 'deepseek-v4.1-flash:free'];
for (const k of kandidat) {
  console.log(`\n== ${k.nama} (${(k.apiKey || '').slice(0, 12)}…)`);
  for (const m of model) {
    try {
      const t0 = Date.now();
      const r = await fetch(`${k.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${k.apiKey}` },
        body: JSON.stringify({ model: m, messages: [{ role: 'user', content: 'Balas: siap' }], max_tokens: 10 }),
        signal: AbortSignal.timeout(60000),
      });
      const t = await r.text();
      let ringkas = t.replace(/\s+/g, ' ').slice(0, 160);
      try { ringkas = JSON.parse(t)?.choices?.[0]?.message?.content?.trim() || ringkas; } catch {}
      console.log(`  ${m.padEnd(24)} → ${r.status} (${Date.now() - t0} ms) ${ringkas}`);
    } catch (e) {
      console.log(`  ${m.padEnd(24)} → GAGAL ${String(e?.message || e).slice(0, 90)}`);
    }
  }
}