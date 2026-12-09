// Banding struktur DOCX live vs replika
import fs from 'node:fs';

const A = 'docs/live-capture/_dxm/live/word/document.xml';
const B = 'docs/live-capture/_dxm/rep/word/document.xml';

const hitung = (s, kata) => s.split(kata).length - 1;
const gaya = (s) => {
  const m = s.match(/w:pStyle w:val="([^"]+)"/g) || [];
  const map = {};
  for (const x of m) {
    const v = x.match(/w:val="([^"]+)"/)[1];
    map[v] = (map[v] || 0) + 1;
  }
  return map;
};

for (const [nama, f] of [['LIVE', A], ['REPLIKA', B]]) {
  const s = fs.readFileSync(f, 'utf8');
  console.log(`---- ${nama} (${s.length} b)`);
  console.log('  w:p        :', hitung(s, '<w:p '), '/', hitung(s, '<w:p>'));
  console.log('  w:tbl      :', hitung(s, '<w:tbl>'));
  console.log('  w:tr       :', hitung(s, '<w:tr '), '/', hitung(s, '<w:tr>'));
  console.log('  sectPr     :', hitung(s, '<w:sectPr'));
  console.log('  pStyle     :', hitung(s, 'w:pStyle'));
  console.log('  drawings   :', hitung(s, '<w:drawing>'));
  console.log('  fldChar    :', hitung(s, '<w:fldChar'));
  console.log('  instrText  :', hitung(s, '<w:instrText'));
  console.log('  hdr/ftr ref:', hitung(s, 'footerReference'), hitung(s, 'headerReference'));
  console.log('  styles     :', JSON.stringify(gaya(s)));
}
