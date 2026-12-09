import fs from 'fs';
const s = fs.readFileSync('docs/live-capture/_dxm/live/word/styles.xml', 'utf8');
for (const id of ['Heading1', 'Heading2', 'Heading3', 'Heading4', 'Normal', 'ListParagraph', 'TOC1', 'TOC2', 'TableofFigures', 'Caption']) {
  const m = new RegExp('<w:style [^>]*w:styleId="' + id + '"[\\s\\S]*?</w:style>').exec(s);
  console.log('== ' + id + ' ==');
  console.log(m ? m[0] : '(tidak ada)');
}
const dd = /<w:docDefaults[\s\S]*?<\/w:docDefaults>/.exec(s);
console.log('== docDefaults ==');
console.log(dd ? dd[0] : 'none');