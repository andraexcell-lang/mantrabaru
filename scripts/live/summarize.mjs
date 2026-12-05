import fs from 'node:fs';
const m = JSON.parse(fs.readFileSync('docs/live-capture/manifest.json', 'utf8'));
const pages = m.pages;

const member = pages.filter(p => p.path.startsWith('/dashboard'));
console.log('TOTAL halaman:', pages.length, '| member:', member.length);
console.log('\n=== SIDEBAR /dashboard/member (link unik) ===');
const dash = pages.find(p => p.path === '/dashboard/member');
const uniq = [...new Map((dash?.links || []).filter(l => l.h && l.h.startsWith('/dashboard')).map(l => [l.h, l])).values()];
for (const l of uniq) console.log(`  ${JSON.stringify(l.t)} -> ${l.h}`);

console.log('\n=== ROUTE MEMBER (non pedoman-kampus) ===');
const nonPed = member.filter(p => !p.path.includes('/pedoman-kampus/'));
for (const p of nonPed) console.log(`  ${p.path.padEnd(52)} | ${p.title.slice(0, 40)}`);

console.log('\n=== BUTTONS per halaman kunci ===');
for (const key of ['/dashboard/member', '/dashboard/member/proyek-baru', '/dashboard/member/proyek', '/dashboard/member/asisten', '/dashboard/member/studio/706d725f-efdc-46d3-92c5-6e6a7a41bcb1']) {
  const p = pages.find(x => x.path === key);
  if (!p) continue;
  console.log(`\n-- ${key} (${p.buttons.length} btn)`);
  const ub = [...new Set(p.buttons.map(b => b.t).filter(Boolean))];
  console.log('   ' + ub.slice(0, 40).join(' | '));
}
fs.writeFileSync('docs/live-capture/_ringkas.json', JSON.stringify({ total: pages.length, member: member.map(p => ({ path: p.path, title: p.title, links: p.links.length, buttons: p.buttons.length })) }, null, 2));