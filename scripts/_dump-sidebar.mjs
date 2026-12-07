import fs from 'node:fs';
const f = process.argv[2] || 'docs/live-capture/live-now/dashboard-member.html';
const h = fs.readFileSync(f, 'utf8');
const i = h.indexOf('<nav');
const j = h.indexOf('</nav>', i);
const nav = h.slice(i, j);
// mark headings (p) and links
let s = nav.replace(/<svg[\s\S]*?<\/svg>/g, ' ');
s = s.replace(/<p[^>]*>([\s\S]*?)<\/p>/g, '\n## $1\n');
s = s.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (m, href, inner) => '\n[LINK ' + href.replace('https://mantrariset.com', '') + '] ' + inner + '\n');
s = s.replace(/<button[^>]*>([\s\S]*?)<\/button>/g, (m, inner) => '\n[BTN] ' + inner + '\n');
s = s.replace(/<[^>]+>/g, ' ');
s = s.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
console.log(s);
