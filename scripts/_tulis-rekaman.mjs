import fs from 'fs';

const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => {
  const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  if (!m) throw new Error('no <main>');
  return m[1];
};

// 1) 4 rekaman studio: public/rekaman/studio/<id>.html = inner <main> capture fresh
const ids = [
  '09dbb143-751e-4d62-a514-618c1f349816',
  '706d725f-efdc-46d3-92c5-6e6a7a41bcb1',
  '8ee249b2-1f79-447c-afc6-97d503e85a24',
  'c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c',
];
for (const id of ids) {
  const h = fs.readFileSync(`docs/live-capture/fresh/dashboard__member__studio__${id}.html`, 'utf8');
  const inner = mainOf(h);
  fs.writeFileSync(`public/rekaman/studio/${id}.html`, inner);
  console.log(`studio ${id}  -> ${inner.length}b`);
}

// 2) rekaman komunitas: public/rekaman/halaman/komunitas.html = inner <main> capture fresh
{
  const h = fs.readFileSync('docs/live-capture/fresh/dashboard__member__komunitas.html', 'utf8');
  const inner = mainOf(h);
  fs.writeFileSync('public/rekaman/halaman/komunitas.html', inner);
  console.log(`komunitas -> ${inner.length}b  head=${JSON.stringify(inner.slice(0, 90))}`);
}
