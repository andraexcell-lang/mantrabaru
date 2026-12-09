import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
const norm = (s) => s.replace(/\s+/g, ' ').replace(/> </g, '><');
const target = '<w:pPr><w:spacing w:after="120" w:before="120" w:line="360"/><w:jc w:val="center"/></w:pPr>';
paras.forEach((p, i) => {
  if (norm(p).includes(target)) {
    const t = (p.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
    console.log(`#${i} :: "${t}"`);
  }
});
// juga gambar paragraph (after=0 before=120)
const t2 = '<w:spacing w:after="0" w:before="120"';
console.log('--- gambar/other ---');
paras.forEach((p, i) => {
  if (norm(p).includes(t2)) {
    const t = (p.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
    console.log(`#${i} :: "${t.slice(0, 40)}"`);
  }
});
