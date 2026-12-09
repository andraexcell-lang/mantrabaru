import fs from 'node:fs';
import JSZip from 'jszip';
const z = await JSZip.loadAsync(fs.readFileSync('docs/live-capture/replika-naskah.docx'));
const x = await z.file('word/document.xml').async('string');
const re = /<(\/?)([A-Za-z_][\w.:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
let m;
while ((m = re.exec(x))) {
  if (m.index > 100700 && m.index < 101400) console.log(m.index, m[1] + m[2], JSON.stringify(m[3]).slice(0, 40), JSON.stringify(m[4]));
}