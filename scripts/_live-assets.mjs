import fs from 'fs';

const files = [
  'tmp_itb_live.html',
  'docs/live-capture/fresh/dashboard__member__pedoman-kampus__itb.html',
  'docs/live-capture/dashboard__member__pedoman-kampus__itb.html',
];
for (const f of files) {
  if (!fs.existsSync(f)) { console.log('MISSING', f); continue; }
  const h = fs.readFileSync(f, 'utf8');
  const srcs = [...h.matchAll(/src="([^"]*_next\/static[^"]*)"/g)].map((x) => x[1]);
  const links = [...h.matchAll(/href="([^"]*_next\/static[^"]*\.css[^"]*)"/g)].map((x) => x[1]);
  const bid = (h.match(/"buildId":"([^"]+)"/) || [])[1] || '';
  console.log('==', f, 'len', h.length, 'buildId', bid, 'scripts', srcs.length);
  console.log(srcs.slice(0, 40).join('\n'));
  console.log('CSS:', links.join(' '));
}
