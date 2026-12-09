import fs from 'fs';
const doc = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
console.log('=== TTD (3 contoh) ===');
paras.filter((p) => /w:framePr/.test(p)).slice(0, 3).forEach((p) => console.log(p, '\n'));
console.log('=== TTD teks 5 paragraf pertama ===');
paras.filter((p) => /w:framePr/.test(p)).slice(0, 5).forEach((p) => {
  console.log(JSON.stringify((p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, ''))));
});
console.log('=== TOC1 teks ===');
paras.filter((p) => /w:pStyle w:val="TOC1"/.test(p)).forEach((p) => {
  const t = (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join(' || ');
  console.log(JSON.stringify(t));
});
console.log('=== TOC2 teks (pertama 10) ===');
paras.filter((p) => /w:pStyle w:val="TOC2"/.test(p)).slice(0, 10).forEach((p) => {
  const t = (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join(' || ');
  console.log(JSON.stringify(t));
});
console.log('=== TableofFigures teks ===');
paras.filter((p) => /w:pStyle w:val="TableofFigures"/.test(p)).forEach((p) => {
  const t = (p.match(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join(' || ');
  console.log(JSON.stringify(t));
});
console.log('=== Heading1 run mentah (KATA PENGANTAR + BAB I) ===');
paras.filter((p) => /w:pStyle w:val="Heading1"/.test(p)).slice(0, 1).forEach((p) => console.log(p));
console.log('=== Lampiran Heading2 mentah ===');
paras.filter((p) => /w:pStyle w:val="Heading2"/.test(p)).filter((p) => /Lampiran/.test(p)).forEach((p) => console.log(p));
console.log('=== Heading3 mentah contoh ===');
console.log((paras.find((p) => /w:pStyle w:val="Heading3"/.test(p)) || '').slice(0, 400));
