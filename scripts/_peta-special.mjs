import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const body = doc.slice(doc.indexOf('<w:body>'));
const seq = [];
let pi = 0, tblN = 0;
const tok = /<w:tbl>|<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:p\/>/g;
let m;
while ((m = tok.exec(body))) {
  const s = m[0];
  if (s === '<w:tbl>') { tblN += 1; seq.push({ i: pi, k: `TBL#${tblN}` }); continue; }
  const pr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ').replace(/> </g, '><');
  const t = (s.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').slice(0, 32);
  seq.push({ i: pi, k: pr, t });
  pi += 1;
}
const want = [/after="60"/, /after="120" w:before="120"/, /after="0" w:before="120"/, /w:framePr/, /sectPr/];
seq.forEach((o, idx) => {
  if (typeof o.k === 'string' && want.some((r) => r.test(o.k)) && !/line=/.test(o.k.replace(/after="120" w:before="120" w:line="360"/, ''))) {
    const win = seq.slice(Math.max(0, idx - 2), idx + 3).map((x) => `${x.i}${x.k.startsWith('<w:pPr>') && x.k.includes('TBL') ? '' : ''}:${String(x.k).slice(0, 60)}|${x.t}`);
    console.log(`#${o.i} ${o.t || '(kosong)'}\n    ${win.join('\n    ')}\n`);
  }
});
