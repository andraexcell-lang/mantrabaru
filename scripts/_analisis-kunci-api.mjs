import fs from 'node:fs';

const f='docs/live-capture/fresh/dashboard__member__settings.html';
const t=fs.readFileSync(f,'utf8');
const i=t.indexOf('Kunci API');
console.log('=== KONTEKS Kunci API (settings) ===');
console.log(t.slice(Math.max(0,i-1200), i+3000).replace(/<svg[\s\S]*?<\/svg>/g,'[svg]').replace(/\s+/g,' '));

const g='docs/live-capture/fresh/plugin-word.html';
const tg=fs.readFileSync(g,'utf8');
const j=tg.indexOf('Kunci API');
console.log('\n\n=== KONTEKS Kunci API (plugin-word) ===');
console.log(tg.slice(Math.max(0,j-1500), j+2500).replace(/<svg[\s\S]*?<\/svg>/g,'[svg]').replace(/\s+/g,' '));