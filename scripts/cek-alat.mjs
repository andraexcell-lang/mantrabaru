import { TOOL_FORM } from '../src/lib/seed/tools.js';
const m = await import('../src/lib/alat.js');
const kinds = Object.keys(TOOL_FORM);
for (const k of kinds) {
  const fields = TOOL_FORM[k].fields || [];
  const data = {};
  for (const f of fields) data[f.name] = f.type === 'select' ? (f.options || [])[0] : `UJI-${f.name}`;
  let hasil;
  try { hasil = m.jalankanAlat(k, data, { id: 'u-dedi', nama: 'Tester', email: 't@t.id' }); }
  catch (e) { console.log(`${k}: ERROR ${e.message}`); continue; }
  const isi = JSON.stringify(hasil).slice(0, 200);
  const terekam = Object.keys(data).filter((n) => isi.toUpperCase().includes(String(data[n]).toUpperCase().slice(0, 9)));
  console.log(`${k.padEnd(20)} ok=${hasil.ok} jenis=${hasil.html ? 'html' : hasil.items ? 'items' : hasil.hasil ? 'hasil' : hasil.sidang ? 'sidang' : hasil.ppt ? 'ppt' : hasil.tabel ? 'tabel' : '-'} kredit=${hasil.kreditDipakai ?? hasil.biaya ?? 0} memakai_input=[${terekam.join(',')}]`);
}
void 0;
void m.jalankanDanPotong;
