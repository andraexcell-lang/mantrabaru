import fs from 'node:fs';
const files = ['_chunk-layout.js','_chunk-page.js','live-home.html','live-harga.html','live-faq.html'];
const KW=['openai','gpt-4','gpt-5','gpt','chatgpt','gemini','claude','anthropic','deepseek','groq','mistral','llama','qwen','ollama','openrouter','grok','xai','cohere','tokenharbor','chat/completions','apiKey','api_key','grok-'];
for(const f of files){
  if(!fs.existsSync(f)){console.log('MISSING',f);continue;}
  const t=fs.readFileSync(f,'utf8');
  const hits=[];
  for(const k of KW){
    const re=new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');
    const m=t.match(re);
    if(m&&m.length) hits.push(k+'×'+m.length);
  }
  console.log(f.padEnd(20), hits.length?hits.join(' | '):'(bersih)');
  if(hits.length){
    for(const k of hits){
      const name=k.split('×')[0];
      let idx=-1,n=0;
      while((idx=t.toLowerCase().indexOf(name.toLowerCase(),idx+1))!==-1 && n<3){
        console.log('   …',t.slice(Math.max(0,idx-90),idx+110).replace(/\s+/g,' '));
        n++;
      }
    }
  }
}