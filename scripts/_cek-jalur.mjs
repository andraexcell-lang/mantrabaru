import fs from 'node:fs';
import { jalurAi, ringkasKunci } from '../src/lib/ai-provider.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const jalur = jalurAi(db);
console.log('jumlah kunci di jalur:', jalur.length);
jalur.forEach((k, i) => console.log(`  ${i + 1}. ${k.namaKunci} → ${k.penyedia} / ${k.model} @ ${k.baseUrl} (kunci: ${(k.apiKey || '').slice(0, 8) || 'tanpa kunci'})`));
console.log('\nringkas untuk UI:');
for (const k of ringkasKunci(db)) console.log(`  - [${k.prioritas}] ${k.nama} | ${k.model} | ${k.tersamar || 'belum ada'} | siap=${k.siap} aktif=${k.aktif}`);

// simulasi fallback nyata memakai jalur dari db (tokenharbor gagal → stub lokal)
const { tanyaAi } = await import('../src/lib/ai-provider.js');
const r = await tanyaAi(jalur, { sistem: 'uji', prompt: 'Tulis satu paragraf singkat tentang kinerja pegawai.' });
console.log('\nhasil tanyaAi(jalurAi(db)) → ok:', r.ok, '| dipakai:', r.namaKunci || r.model, '| cadangan ke-', r.cadangan);
for (const p of r.percobaan || []) console.log('   -', p.nama, '→', p.ok ? 'BERHASIL' : `GAGAL (${p.status || '-'})`);