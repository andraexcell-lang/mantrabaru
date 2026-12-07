import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
const main = (h.match(/<main[\s\S]*<\/main>/) || [''])[0];
// opsi select
for (const sel of main.matchAll(/<select[\s\S]*?<\/select>/gi)) {
  const opts = [...sel[0].matchAll(/<option[^>]*>([^<]*)<\/option>/gi)].map((m) => m[1].trim());
  console.log('SELECT OPTIONS:', JSON.stringify(opts));
}
// input placeholder + type
for (const inp of main.matchAll(/<input\b([^>]*)>/gi)) {
  const at = inp[1];
  console.log('INPUT', (at.match(/type="([^"]*)"/) || [])[1], '| placeholder="' + ((at.match(/placeholder="([^"]*)"/) || [])[1] || '') + '" |', (at.match(/name="([^"]*)"/) || [])[1] || '');
}
// teks lengkap area affiliate
const i = main.indexOf('Program Affiliate');
const j = main.indexOf('Simpan Rekening');
console.log('----- RAW AREA -----');
let raw = main.slice(Math.max(0, i - 200), j + 300);
raw = raw.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
console.log(raw.replace(/></g, '>\n<').slice(0, 6000));
