import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const s = fs.readFileSync(B + 'numbering.xml', 'utf8');
const out = [];
const w = (x) => out.push(x);
w('len=' + s.length);
const abs = s.match(/<w:abstractNum\b[\s\S]*?<\/w:abstractNum>/g) || [];
w('abstractNum count=' + abs.length);
abs.forEach((a, i) => {
  const id = (a.match(/w:abstractNumId="(\d+)"/) || [])[1];
  const lvls = (a.match(/<w:lvl\b/g) || []).length;
  w(`\n--- abs#${i} id=${id} lvl=${lvls} len=${a.length} ---`);
  if (i < 3) w(a);
});
w('\n==== NAMA num ====');
const nums = s.match(/<w:num\b[\s\S]*?<\/w:num>/g) || [];
w('num count=' + nums.length);
nums.forEach((n, i) => w(`${i}: ${n}`));

fs.writeFileSync('docs/live-capture/_dump-numbering-live.txt', out.join('\n'));
console.log(out.join('\n').slice(0, 6000));
