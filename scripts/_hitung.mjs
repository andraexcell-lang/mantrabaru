import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
for (const k of ['Pengaturan lanjutan', 'Tinjau &amp; buat', 'Ubah Judul', 'Pra-proposal', 'Ringkasan pilihanmu', '<details', 'Struktur bab kustom', 'Identitas &amp; kampus', 'Judul &amp; penelitian', 'Terindeks Sinta', 'Opsional']) {
  const n = h.split(k).length - 1;
  console.log(n, k);
}
