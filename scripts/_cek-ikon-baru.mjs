import fs from 'node:fs';
const t = fs.readFileSync('src/components/Ikon.jsx', 'utf8');
const perlu = ['coins', 'wand-sparkles', 'paperclip', 'layers', 'file-code', 'scroll-text', 'list-tree', 'table', 'calculator', 'tags', 'minimize-2', 'library', 'message-circle', 'target', 'flask-conical', 'book-open', 'file-text', 'list-checks', 'settings', 'sparkles', 'chart-column'];
for (const n of perlu) {
  const ada = new RegExp(`('|")?${n.replace(/-/g, '\\-')}('|")?\\s*:`).test(t);
  console.log(ada ? `ok    ${n}` : `HILANG ${n}`);
}