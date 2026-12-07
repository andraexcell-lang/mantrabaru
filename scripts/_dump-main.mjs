import fs from 'node:fs';
const f = process.argv[2];
const h = fs.readFileSync(f, 'utf8');
const main = (h.match(/<main[\s\S]*<\/main>/) || [''])[0];
const s = main.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
for (const t of s.matchAll(/<(button|select|option|a|input|textarea|summary|details|h1|h2|h3|code|label)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
  const tag = t[1].toLowerCase(), at = t[2] || '', txt = t[3].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const label = (at.match(/aria-label="([^"]*)"/) || [])[1] || (at.match(/title="([^"]*)"/) || [])[1] || txt;
  const href = (at.match(/href="([^"]*)"/) || [])[1] || '';
  const ph = (at.match(/placeholder="([^"]*)"/) || [])[1] || '';
  console.log(tag + ' | ' + (label || ph || '(kosong)').slice(0, 90) + (href ? ' | ' + href.replace('https://mantrariset.com', '') : ''));
}
