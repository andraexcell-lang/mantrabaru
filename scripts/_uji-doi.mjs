import { verifikasiDoi, cariCrossref } from '../src/lib/rag.js';

for (const doi of ['10.1037/0003-066X.55.1.5', '10.1016/j.jbusres.2020.01.001', '10.52160/ejmm.v3i5.239']) {
  const v = await verifikasiDoi(doi);
  console.log(doi, '→', v.ok ? `SAH: ${v.judul?.slice(0, 60)} (${v.tahun}) ${v.jurnal}` : `GAGAL: ${v.galat}`);
}

const c = await cariCrossref('budaya organisasi kinerja pegawai', { limit: 3 });
console.log('\ncrossref ok:', c.ok, '| jumlah:', (c.hasil || []).length, '| galat:', c.galat || '-');
for (const r of (c.hasil || []).slice(0, 3)) console.log('  -', r.tahun, '|', r.judul.slice(0, 70), '| doi:', r.doi || '-');