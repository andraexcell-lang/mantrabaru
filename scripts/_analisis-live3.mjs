import fs from 'node:fs';
import path from 'node:path';

const DIR = 'docs/live-capture/fresh';
const files = [
  'dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html',
  'dashboard__member__studio__706d725f-efdc-46d3-92c5-6e6a7a41bcb1.html',
  'dashboard__member__olah-data.html',
  'dashboard__member__settings.html',
  'plugin-word.html',
];
const KW = ['xai','grok','gpt','groq','gemini','claude','deepseek','llama','qwen','mistral','openrouter','openai','anthropic','kunci api','api key','model:','pilih model','ganti model'];

function strip(t){
  // buang isi <script> non-JSON besar & <style> supaya teks terbaca
  return t.replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<script[\s\S]*?<\/script>/gi,' ');
}
function ctx(teks, kata, j=110){
  const out=[]; const low=teks.toLowerCase(); const k=kata.toLowerCase();
  let i=0, c=0;
  while((i=low.indexOf(k,i))!==-1 && c<6){ out.push(teks.slice(Math.max(0,i-j), i+j).replace(/\s+/g,' ').trim()); i+=k.length; c++; }
  return out;
}

for (const f of files){
  const p = path.join(DIR,f);
  if(!fs.existsSync(p)) { console.log('MISSING', f); continue; }
  const raw = fs.readFileSync(p,'utf8');
  const teks = strip(raw);
  console.log('\n===', f, '(', raw.length, 'byte )');
  for(const k of KW){
    const n = (teks.toLowerCase().match(new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length;
    if(!n) continue;
    console.log(`\n-- "${k}" x${n}`);
    for(const c of ctx(teks,k)) console.log('   …', c);
  }
}