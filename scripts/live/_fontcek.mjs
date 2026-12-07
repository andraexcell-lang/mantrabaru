// Cetak aturan font-family dari CSS live (.font-sans, .font-heading, .font-serif, body)
import fs from 'node:fs';
const css = fs.readFileSync('scripts/live/_css/90bbf863f823be3a.css', 'utf8');
for (const sel of ['.font-sans{', '.font-heading{', '.font-serif{', '.font-mono{']) {
  const i = css.indexOf(sel);
  console.log(sel, '->', i < 0 ? 'TIDAK ADA' : css.slice(i, css.indexOf('}', i) + 1));
}
const j = css.indexOf('--font-');
console.log('\n--font- pertama di 90bbf:', j >= 0 ? css.slice(j - 60, j + 120) : 'tidak ada');