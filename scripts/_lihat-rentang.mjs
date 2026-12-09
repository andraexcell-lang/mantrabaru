import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
const info = (p) => {
  const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || 'Normal';
  const pr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ').replace(/> </g, '><');
  const t = (p.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').slice(0, 45);
  const dr = /<w:drawing>/.test(p) ? ' [DRAW]' : '';
  return `${st}${dr} "${t}"  <<${pr}>>`;
};
for (let i = 465; i <= 480; i++) console.log(`${i}: ${info(paras[i])}`);
console.log('');
for (let i = 530; i <= 575; i++) console.log(`${i}: ${info(paras[i])}`);
