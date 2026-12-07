import fs from 'fs';
const dir = 'docs/live-capture/fresh';
const h = fs.readFileSync(dir + '/dashboard__member__pedoman-kampus__ipb.html', 'utf8');
let decoded = '';
const re = /self\.__next_f\.push\((\[.*?\])\)<\/script>/gs;
let m;
while ((m = re.exec(h))) { try { const arr = JSON.parse(m[1]); if (typeof arr[1] === 'string') decoded += arr[1]; } catch (e) {} }
for (const needle of ['"pedoman":[', '"slug":"ipb"', '"kerangkaMantra"', '"kampus":', '"punyaPedoman"']) {
  console.log(needle, '@', decoded.indexOf(needle), 'count', decoded.split(needle).length - 1);
}
const i = decoded.indexOf('"slug":"ipb"');
console.log('\ncontext:\n', decoded.slice(i - 400, i + 400));
