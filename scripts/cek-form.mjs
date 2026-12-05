import { TOOL_FORM } from '../src/lib/seed/tools.js';
import { biayaAlat } from '../src/lib/alat.js';

console.log('--- biaya per alat ---');
for (const k of Object.keys(TOOL_FORM)) console.log(`${k.padEnd(20)} ${biayaAlat(k, { alat: 'SPSS' })} kredit`);
console.log('olah-data/transkripsi :', biayaAlat('olah-data', { alat: 'Transkripsi' }));
console.log('olah-data/SPSS        :', biayaAlat('olah-data', { alat: 'SPSS' }));
console.log('olah-data/SmartPLS    :', biayaAlat('olah-data', { alat: 'SmartPLS' }));
console.log('olah-data/EViews      :', biayaAlat('olah-data', { alat: 'EViews' }));
console.log('olah-data/tidak diisi :', biayaAlat('olah-data', {}));
console.log('');
for (const k of Object.keys(TOOL_FORM)) if (biayaAlat(k, {}) === 0) console.log(`gratis: ${k}`);

console.log('\n--- field formulir ---');
for (const [k, v] of Object.entries(TOOL_FORM)) {
  console.log(`\n${k} (${v.aksi}, ${v.kredit} kredit) → ${v.tombol}`);
  for (const f of v.fields || []) console.log(`   - ${f.name}${f.required ? '*' : ''} : ${f.type || 'text'}${f.options ? ' [' + f.options.join(' | ') + ']' : ''}`);
}