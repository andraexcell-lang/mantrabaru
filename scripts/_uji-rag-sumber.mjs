// Uji sumber referensi nyata: Crossref + OpenAlex + DOAJ (+ Semantic), lalu verifikasi DOI.
import { cariSemua, ringkasSumber, verifikasiDoi } from '../src/lib/rag.js';

const kueri = 'pengaruh motivasi kerja dan budaya organisasi terhadap kinerja pegawai';
console.log('kueri:', kueri, '\n');

const t0 = Date.now();
const h = await cariSemua(kueri, { limit: 8, sumber: ['crossref', 'openalex', 'doaj', 'semantic'] });
const refs = h.hasil || [];
console.log('ok:', h.ok, '| jumlah referensi:', refs.length, '| ms:', Date.now() - t0);
console.log('sumber yang menjawab:', JSON.stringify(h.termasuk || []));
console.log('ringkas sumber:', JSON.stringify(ringkasSumber(refs)));
if (h.galat) console.log('galat pertama:', h.galat);
console.log('');

for (const r of refs.slice(0, 12)) {
  console.log(`- [${r.sumber}] ${r.tahun || '----'} | ${r.judul.slice(0, 80)}`);
  console.log(`    penulis: ${(r.penulis || '-').slice(0, 68)} | doi: ${r.doi || '-'}`);
}

const denganDoi = refs.filter((r) => r.doi);
console.log('\nreferensi ber-DOI:', denganDoi.length);
if (denganDoi[0]) {
  const v = await verifikasiDoi(denganDoi[0].doi);
  console.log('verifikasiDoi contoh →', v.ok ? `SAH: ${v.judul?.slice(0, 68)} (${v.tahun || '-'})` : `GAGAL: ${v.galat}`);
}