import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const re = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
let m; const P = [];
while ((m = re.exec(body))) P.push(m[0]);
for (const i of process.argv.slice(2).map(Number)) {
  console.log('===== p' + i + ' =====');
  console.log(P[i].slice(0, 1800));
}
