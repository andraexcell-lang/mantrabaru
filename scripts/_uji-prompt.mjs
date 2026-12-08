// Uji struktur prompt: pastikan SETIAP tugas punya system + prompt sendiri (bukan satu prompt untuk semua).
import fs from 'node:fs';
import { daftarTugasPrompt, susunPromptTugas } from '../src/lib/prompt-mesin.js';

const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const proyek = db.proyek[0] || { judul: 'Contoh', bab: [{ nomor: 1, sub: [{ judul: 'Latar Belakang' }] }] };
const referensi = (db.referensiProyek?.[proyek.id] || []).slice(0, 6);
const bab = proyek.bab?.[0];

console.log('proyek contoh:', proyek.judul);
console.log('referensi dipakai:', referensi.length, '\n');

const tugas = daftarTugasPrompt();
const sistemUnik = new Set();
const promptUnik = new Set();
console.log('id'.padEnd(12), 'system'.padStart(7), 'prompt'.padStart(7), ' keluaran');
for (const t of tugas) {
  const p = susunPromptTugas({
    tugas: t.id, proyek, bab: 1, sub: bab?.sub?.[0]?.judul || 'Latar Belakang Masalah', referensi,
    data: { subbab: (bab?.sub || []).map((s) => s.judul), isi: '(isi naskah contoh)', teks: '(teks peneliti)', tanya: 'Bagaimana menentukan sampel?' },
  });
  sistemUnik.add(p.sistem);
  promptUnik.add(p.prompt);
  const samaDenganSubbab = p.prompt === susunPromptTugas({ tugas: 'subbab', proyek, bab: 1, sub: 'x', referensi }).prompt;
  console.log(p.tugas.padEnd(12), String(p.sistem.length).padStart(7), String(p.prompt.length).padStart(7), ` ${t.keluaran}${samaDenganSubbab ? '  <-- SAMA (masalah!)' : ''}`);
}
console.log(`\ntotal tugas: ${tugas.length} | system unik: ${sistemUnik.size} | prompt unik: ${promptUnik.size}`);
console.log('semua system unik?', sistemUnik.size === tugas.length, '| semua prompt unik?', promptUnik.size === tugas.length);
console.log('\ncontoh system (parafrase):\n', susunPromptTugas({ tugas: 'parafrase', proyek, referensi }).sistem);
console.log('\ncontoh awal prompt (analisis):\n', susunPromptTugas({ tugas: 'analisis', proyek, referensi }).prompt.slice(0, 420), '…');