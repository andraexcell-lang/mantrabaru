// Audit statis: cari <button> yang TIDAK punya handler sama sekali
// (tidak ada onClick/onSubmit/on* lain, bukan type="submit" dalam form,
// tidak disabled, tidak spread {...}). Jalankan: node scripts/audit-tombol.mjs
import fs from 'node:fs';
import path from 'node:path';

const AKAR = 'src';
const berkas = [];
(function jelajah(dir) {
  for (const n of fs.readdirSync(dir)) {
    const p = path.join(dir, n);
    const st = fs.statSync(p);
    if (st.isDirectory()) jelajah(p);
    else if (/\.(jsx?|tsx?)$/.test(n)) berkas.push(p);
  }
})(AKAR);

// Ekstrak tag pembuka yang dimulai dari kemunculan '<button'
function tagPembuka(src, i) {
  // i = indeks '<'
  let j = i + 1, depthBraces = 0, str = null, out = '';
  while (j < src.length) {
    const c = src[j];
    out += c;
    if (str) {
      if (c === '\\') { out += src[j + 1]; j += 2; continue; }
      if (c === str) str = null;
      j++; continue;
    }
    if (c === '"' || c === "'" || c === '`') { str = c; j++; continue; }
    if (c === '{') depthBraces++;
    else if (c === '}') depthBraces--;
    else if (c === '>' && depthBraces === 0) break;
    j++;
  }
  return { tag: out, akhir: j };
}

const mati = [];
const total = { semua: 0 };
for (const f of berkas) {
  const src = fs.readFileSync(f, 'utf8');
  let idx = 0;
  while ((idx = src.indexOf('<button', idx)) !== -1) {
    // pastikan bukan bagian dari kata lain (mis. '<buttons')
    const setelah = src[idx + 7];
    if (setelah && /[A-Za-z0-9]/.test(setelah)) { idx += 7; continue; }
    const { tag, akhir } = tagPembuka(src, idx);
    total.semua++;
    const baris = src.slice(0, idx).split('\n').length;
    const punyaHandler = /\son[A-Z][A-Za-z]*\s*=/.test(tag) || /\.\.\./.test(tag);
    const typeSubmit = /type\s*=\s*["']submit["']/.test(tag);
    const disabled = /\sdisabled\b/.test(tag);
    if (!punyaHandler && !typeSubmit && !disabled) {
      mati.push({ file: f, baris, tag: tag.replace(/\s+/g, ' ').slice(0, 160) });
    }
    idx = akhir + 1;
  }
}

console.log('Total <button> ditemukan:', total.semua);
console.log('Tanpa handler (perlu dicek):', mati.length);
console.log('---');
for (const m of mati) console.log(`${m.file}:${m.baris}\n    ${m.tag}`);
