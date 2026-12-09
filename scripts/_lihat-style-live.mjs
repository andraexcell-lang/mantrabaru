import fs from 'node:fs';
const s = fs.readFileSync('docs/live-capture/_dxm/live/word/styles.xml', 'utf8');
for (const id of ['Heading1', 'Heading2', 'Heading3', 'Heading4', 'TOC1', 'TOC2', 'TableofFigures', 'ListParagraph', 'Bibliography']) {
  const m = s.match(new RegExp('<w:style [^>]*w:styleId="' + id + '"[^>]*>[\\s\\S]*?</w:style>'));
  console.log('--- ' + id + ' ---');
  console.log(m ? m[0] : '(tidak ada)');
  console.log();
}
