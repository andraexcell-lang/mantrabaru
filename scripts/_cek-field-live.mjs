import fs from 'fs';
const load = (f) => fs.readFileSync(f, 'utf8');
for (const [nama, f] of [['LIVE', 'docs/live-capture/_dxm/live/word/document.xml'], ['REP', 'docs/live-capture/_dxm/rep/word/document.xml']]) {
  const dok = load(f);
  const paras = [...dok.matchAll(/<w:p[ >][\s\S]*?<\/w:p>/g)].map((x) => x[0]);
  console.log('==== ' + nama + ' ====');
  paras.forEach((p, i) => {
    if (!/fldChar|fldSimple/.test(p)) return;
    const t = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('').slice(0, 60);
    const instr = [...p.matchAll(/<w:instrText[^>]*>([\s\S]*?)<\/w:instrText>/g)].map((x) => x[1].trim());
    const fc = [...p.matchAll(/<w:fldChar w:fldCharType="(\w+)"/g)].map((x) => x[1]);
    const fs_ = [...p.matchAll(/<w:fldSimple [^>]*w:instr="([^"]*)"/g)].map((x) => x[1]);
    console.log(i + ' | t=' + JSON.stringify(t) + ' | fldChar=' + fc.join(',') + ' | instr=' + JSON.stringify(instr) + ' | fldSimple=' + JSON.stringify(fs_));
  });
}