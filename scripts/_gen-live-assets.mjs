// Menghasilkan src/lib/docx-live-assets.js dari dump dokumen live:
// styles.xml & settings.xml diambil VERBATIM (hanya font yang disubstitusi).
import fs from 'fs';

const dump = fs.readFileSync('docs/live-capture/_dump-paket-live.txt', 'utf8').split('\n');
let styles = '';
let settings = '';
for (const baris of dump) {
  if (baris.startsWith('<?xml') && baris.includes('<w:styles ')) styles = baris.trim();
  if (baris.startsWith('<?xml') && baris.includes('<w:settings ')) settings = baris.trim();
}
if (!styles) throw new Error('styles.xml live tidak ditemukan');
if (!settings) throw new Error('settings.xml live tidak ditemukan');
if (styles.includes('\\') || settings.includes('\\')) throw new Error('ada backslash, perlu penanganan khusus');

const F = '@@F@@';
const polos = (xml) => xml
  .replace(/w:ascii="Times New Roman" w:cs="Times New Roman" w:eastAsia="Times New Roman" w:hAnsi="Times New Roman"/g,
    `w:ascii="${F}" w:cs="${F}" w:eastAsia="${F}" w:hAnsi="${F}"`);

const isi = `// AUTO-GENERATED oleh scripts/_gen-live-assets.mjs — JANGAN edit manual.
// Sumber: docs/live-capture/_dump-paket-live.txt (styles.xml & settings.xml dokumen live).
const F = ${JSON.stringify(F)};
export const STYLES_XML = ${JSON.stringify(polos(styles))};
export const SETTINGS_XML = ${JSON.stringify(polos(settings))};
export const stylesXml = (font = 'Times New Roman') => STYLES_XML.split(F).join(font);
export const settingsXml = () => SETTINGS_XML;
`;
fs.writeFileSync('src/lib/docx-live-assets.js', isi);
console.log('ditulis src/lib/docx-live-assets.js', 'styles', styles.length, 'settings', settings.length);
