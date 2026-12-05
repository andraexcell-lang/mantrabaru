import fs from 'node:fs';
import path from 'node:path';
const dir = 'docs/live-capture';
const slug = (p) => p.replace(/^\//, '').replace(/[\/\\]+/g, '__').replace(/[^a-zA-Z0-9_.-]/g, '_');
const list = ['dosen-ai','brainstorming','kelayakan-judul','novelty','citation','cari-ebook','custom','verifikasi-referensi','revisi','rapihkan','parafrase','penulisan','karil','artikel-sinta','artikel-sinta/baru','artikel-scopus','tuton'];
for (const p of list) {
  const f = path.join(dir, slug('/dashboard/member/' + p) + '.txt');
  console.log('\n################ ' + p + ' ################');
  if (!fs.existsSync(f)) { console.log('(tidak ada file)'); continue; }
  const t = fs.readFileSync(f, 'utf8').replace(/\r/g, '');
  // ambil 700 char pertama setelah baris yang mengandung judul
  const lines = t.split('\n').filter(l => l.trim());
  console.log(lines.slice(0, 22).join('\n').slice(0, 900));
}