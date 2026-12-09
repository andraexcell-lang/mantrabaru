import fs from 'fs';
const doc = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
console.log('=== SECTPR ===');
(doc.match(/<w:sectPr>[\s\S]*?<\/w:sectPr>/g) || []).forEach((s, i) => console.log(i, s));
console.log('');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
console.log('=== HEADING1 (urutan) ===');
paras.filter((p) => /w:pStyle w:val="Heading1"/.test(p)).forEach((p, i) => {
  const t = (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('|');
  const br = /<w:br\/>/.test(p) ? ' [br]' : '';
  const pb = /pageBreakBefore/.test(p) ? ' [pb]' : '';
  console.log(i + 1, JSON.stringify(t) + br + pb);
});
console.log('=== HEADING2 (urutan, judul) ===');
paras.filter((p) => /w:pStyle w:val="Heading2"/.test(p)).forEach((p, i) => {
  const t = (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('');
  const b = /<w:spacing w:before="0"\/>/.test(p) ? ' before0' : '';
  console.log(i + 1, JSON.stringify(t) + b);
});
console.log('=== urutan gaya paragraf (run-length) ===');
const gaya = paras.map((p) => {
  const s = (p.match(/w:pStyle w:val="([A-Za-z0-9]+)"/) || [])[1];
  if (s) return s;
  if (/w:framePr/.test(p)) return 'ttdFrame';
  if (/<w:drawing>/.test(p) && !/after="40"/.test(p)) return 'gambar';
  if (/w:after="40" w:before="120"/.test(p)) return 'caption';
  if (/w:ind w:left="720" w:hanging="720"/.test(p)) return 'ref';
  if (/w:ind w:firstLine="720"/.test(p)) return 'prosa';
  if (/w:after="20" w:before="20"/.test(p)) return 'sel';
  if (/<w:sectPr>/.test(p)) return 'sectPr';
  if (/w:after="60"\/><\/w:pPr><\/w:p>/.test(p)) return 'spacer60';
  return 'lain:' + (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].slice(0, 90);
});
const out = [];
let prev = null;
let n = 0;
gaya.forEach((g, i) => {
  if (g === prev) n += 1;
  else { if (prev) out.push(`${prev} x${n} (${i - n}..${i - 1})`); prev = g; n = 1; }
});
out.push(`${prev} x${n}`);
console.log(out.join('\n'));
