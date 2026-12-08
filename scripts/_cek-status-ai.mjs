import fs from 'node:fs';
import { konfigDari, aiSiap, ujiAi, daftarModel } from '../src/lib/ai-provider.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const k = konfigDari(db);
console.log('aktif:', k.aktif, '| penyedia:', k.penyedia, '| model:', k.model);
console.log('baseUrl:', k.baseUrl, '| aiSiap:', aiSiap(k));
const dm = await daftarModel(k);
console.log('daftarModel →', dm.ok, dm.jumlah, 'model');
const r = await ujiAi(k);
console.log('\nujiAi ok:', r.ok);
console.log('pesan galat:', r.galat);
console.log('\nlog AI entri:', (db.ai.log || []).length);
console.log('jenis log:', [...new Set((db.ai.log || []).map((l) => l.jenis))].join(', '));