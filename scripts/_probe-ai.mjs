// Probe: bisa import mesin AI replika di node? lalu ukur 1 panggilan sub-bab.
import fs from 'node:fs';
import { tulisSubbabAi } from '../src/lib/ai-naskah.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const proyek = {
  id: 'probe', userId: 'u-3a68c113',
  judul: 'Pengaruh Kepemimpinan Transformasional dan Disiplin Kerja terhadap Kinerja Pegawai PT Bank Sumut Cabang Medan',
  jenjang: 'S1', jenis: 'Skripsi', metode: 'Kuantitatif',
  variabel: '', nama: 'Andra Excell', nim: '20210001', kampus: 'Universitas Sumatera Utara',
  jurusan: 'Manajemen', fak: 'Fakultas Ekonomi dan Bisnis', kota: 'Medan',
  gayaSitasi: 'APA 7th', tahun: '2020-2025', referensiDari: 'all', sumberReferensi: [],
};
const t0 = Date.now();
const r = await tulisSubbabAi({ db, proyek, bab: 1, sub: '1.1 Latar Belakang', arahan: '', pengguna: 'andraexcell@gmail.com', kredit: 0 });
console.log(JSON.stringify({ ok: r.ok, ms: Date.now() - t0, model: r.model, kata: r.kata, paragraf: r.paragraf, panjang: (r.konten || '').length, galat: r.galat || r.error, cuplik: String(r.konten || '').slice(0, 200) }, null, 2));