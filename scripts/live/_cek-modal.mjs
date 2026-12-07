// Cek cepat: apakah modal info & bilah kredit muncul di tiap capture member.
import fs from 'node:fs';
const DIR = 'docs/live-capture';
const files = fs.readdirSync(DIR).filter((f) => f.startsWith('dashboard__') && f.endsWith('.html'));
for (const f of files) {
  const h = fs.readFileSync(DIR + '/' + f, 'utf8');
  const modal = h.includes('Pemeliharaan Selesai');
  const kredit = (h.match(/(\d+|∞)<!-- --> kredit|>(\d+ kredit)</) || [''])[0].replace(/<!-- -->/g, '');
  const aside = /<aside class="([^"]*)"/.exec(h);
  console.log(`${f.padEnd(58)} modal=${modal ? 'YA' : 'tidak'} kredit="${kredit}" aside=${(aside ? aside[1] : '-').slice(0, 40)}`);
}
