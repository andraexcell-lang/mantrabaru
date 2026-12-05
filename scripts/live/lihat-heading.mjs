import fs from 'node:fs';
import path from 'node:path';
const dir = 'docs/live-capture';
const slug = (p) => p.replace(/^\//, '').replace(/[\/\\]+/g, '__').replace(/[^a-zA-Z0-9_.-]/g, '_');
const list = ['dosen-ai','brainstorming','kelayakan-judul','novelty','citation','cari-ebook','custom','verifikasi-referensi','revisi','rapihkan','parafrase','penulisan','karil','artikel-sinta','artikel-sinta/baru','artikel-scopus','tuton','pedoman-kampus'];
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const p of list) {
  const f = path.join(dir, slug('/dashboard/member/' + p) + '.html');
  console.log('\n################ ' + p + ' ################');
  if (!fs.existsSync(f)) { console.log('(tidak ada)'); continue; }
  const h = fs.readFileSync(f, 'utf8');
  const title = (h.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
  const desc = (h.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || '';
  const h1 = [...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => strip(m[1])).filter(Boolean);
  const h2 = [...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => strip(m[1])).filter(Boolean).slice(0, 6);
  const h3 = [...h.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map(m => strip(m[1])).filter(Boolean).slice(0, 6);
  console.log('TITLE:', strip(title));
  if (desc) console.log('DESC :', desc.slice(0, 160));
  console.log('H1   :', JSON.stringify(h1.slice(0, 3)));
  console.log('H2   :', JSON.stringify(h2));
  console.log('H3   :', JSON.stringify(h3));
}