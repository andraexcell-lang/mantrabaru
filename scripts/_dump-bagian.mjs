import fs from 'node:fs';
const h = fs.readFileSync(process.argv[2], 'utf8');
const main = (h.match(/<main[\s\S]*<\/main>/) || [''])[0];
const s = main.replace(/<svg[\s\S]*?<\/svg>/g, '<svg/>');
const i = s.indexOf('Pengaturan Pembayaran');
const j = s.indexOf('</form>') > 0 ? s.indexOf('</form>') : s.length;
let raw = s.slice(i - 200).replace(/></g, '>\n<');
console.log(raw.slice(0, Number(process.argv[3] || 5000)));
