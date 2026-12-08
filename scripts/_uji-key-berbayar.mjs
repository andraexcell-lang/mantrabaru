import fs from 'node:fs';
const raw = fs.readFileSync('.data/db.json','utf8');
const db = JSON.parse(raw);
const k = db.ai.apiKey;
const base = db.ai.baseUrl;
const kandidat = ['deepseek-v4.1-flash','deepseek-v4-flash','mimo-v2.5','gpt-6-luna','gemini-3.8-flash'];
for (const m of kandidat){
  const t0=Date.now();
  let out='';
  try{
    const r = await fetch(`${base}/chat/completions`,{
      method:'POST',
      headers:{'Content-Type':'application/json',Authorization:`Bearer ${k}`},
      body:JSON.stringify({model:m,messages:[{role:'user',content:'ping'}],max_tokens:8,stream:false}),
      signal: AbortSignal.timeout(45000),
    });
    const tx = await r.text();
    out = `${r.status} ${tx.slice(0,150).replace(/\s+/g,' ')}`;
  }catch(e){ out = 'ERR '+e.message; }
  console.log(m.padEnd(22), (Date.now()-t0)+'ms', out);
}