import fs from 'fs';

const p = 'src/app/dashboard/member/page.js';
let L = fs.readFileSync(p, 'utf8').split('\n');
// handle possible trailing \r (file uses LF per earlier reads, but be safe)
const hadCR = L.some((x) => x.endsWith('\r'));
if (hadCR) L = L.map((x) => (x.endsWith('\r') ? x.slice(0, -1) : x));

function setLine(n, fn) {
  const idx = n - 1;
  const before = L[idx];
  const after = fn(before);
  if (after === before) throw new Error('NO-OP at line ' + n + ': ' + before);
  L[idx] = after;
}
function repLine(n, find, repl) {
  setLine(n, (s) => {
    if (!s.includes(find)) throw new Error('line ' + n + ' missing: ' + find);
    return s.replace(find, repl);
  });
}

// ---- card "Terakhir dibuat" ----
repLine(100, '{"PENGARUH BUDAYA KERJA DIGITAL DAN BEBAN KERJA BERLEBIH TERHADAP KINERJA ASN MELALUI MOTIVASI KERJA DI SEKRETARIAT DAERAH KABUPATEN PALI"}',
  '{"Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan"}');
repLine(103, 'aria-valuenow="0"', 'aria-valuenow="100"');
repLine(103, 'aria-label="Kemajuan 0 persen"', 'aria-label="Kemajuan 100 persen"');
repLine(104, 'style={{width: "0%"}}', 'style={{width: "100%"}}');
repLine(108, '{"0"}', '{"5"}');
repLine(112, '{"0"}', '{"100"}');
repLine(141, '{"5 Desember 2026"}', '{"7 Desember 2026"}');
repLine(143, 'studio/8ee249b2-1f79-447c-afc6-97d503e85a24', 'studio/09dbb143-751e-4d62-a514-618c1f349816');
repLine(184, '{"5 kredit tersisa"}', '{"3 kredit tersisa"}');

// ---- li3 date (Medan becomes newest) ----
repLine(669, '{"29 November 2026"}', '{"7 Desember 2026"}');

// ---- reorder <li> blocks: li1=417-517, li2=518-618, li3=619-719, li4=720-820 ----
const head = L.slice(0, 416);           // lines 1..416
const li1 = L.slice(416, 517);          // 417..517
const li2 = L.slice(517, 618);          // 518..618
const li3 = L.slice(618, 719);          // 619..719
const li4 = L.slice(719, 820);          // 720..820
const tail = L.slice(820);              // 821..end
if (!li1[0].includes('<li ') || !li2[0].includes('<li ') || !li3[0].includes('<li ') || !li4[0].includes('<li ')) {
  throw new Error('block boundary check failed');
}
if (!li1[li1.length - 1].includes('</li>') || !li4[li4.length - 1].includes('</li>')) {
  throw new Error('block tail check failed');
}
const out = [...head, ...li3, ...li1, ...li2, ...li4, ...tail];
fs.writeFileSync(p, out.join(hadCR ? '\r\n' : '\n'), 'utf8');
console.log('OK  lines', L.length, '->', out.length, '| order li3,li1,li2,li4');
