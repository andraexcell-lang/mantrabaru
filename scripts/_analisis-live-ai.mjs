// Analisis live mantrariset.com: cari jejak provider AI / model / endpoint / kunci.
import { readFileSync, writeFileSync } from 'node:fs';

const BASE = 'https://mantrariset.com';
const KW = ['openai', 'gpt-4', 'gpt-5', 'gpt-', 'chatgpt', 'gemini', 'claude', 'anthropic', 'deepseek', 'groq', 'mistral', 'llama', 'qwen', 'ollama', 'openrouter', 'together.ai', 'tokenharbor', 'perplexity', 'xai', 'grok', 'cohere', 'huggingface', 'replicate', 'api_key', 'apikey', 'api-key', '/v1/chat', 'chat/completions', 'completions', 'model:', 'model=', 'gpt-4o-mini', 'gemini-1.5', 'gemini-2', 'claude-3', 'llama-3', 'llama3'];

function temukan(teks, label) {
  const hits = {};
  const T = teks.toLowerCase();
  for (const k of KW) {
    const n = T.split(k.toLowerCase()).length - 1;
    if (n) hits[k] = n;
  }
  console.log(`\n### ${label} — ${Object.keys(hits).length ? JSON.stringify(hits) : '(tidak ada jejak)'}`);
  return hits;
}

const kerangka = new Map();

async function ambil(url) {
  try {
    const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000), headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) MantraRecon/1.0' } });
    const t = await r.text();
    return { status: r.status, teks: t };
  } catch (e) { return { status: 0, teks: '', err: e.message }; }
}

const utama = await ambil(BASE + '/');
console.log('beranda:', utama.status, utama.teks.length, 'byte');
writeFileSync('body.html', utama.teks);
temukan(utama.teks, 'BERANDA');

// Cari semua URL skrip JS + CSS + tautan internal
const js = [...new Set([...utama.teks.matchAll(/["']([^"']*\/_next\/static\/[^"']+\.js)["']/g)].map((m) => m[1]))];
const internal = [...new Set([...utama.teks.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]))];
console.log('\nskrip JS:', js.length, '| jalur internal:', internal.length);

// Analisis beberapa halaman penting
for (const p of ['/harga', '/faq', '/tentang', '/fitur', '/panduan', '/paket']) {
  const r = await ambil(BASE + p);
  temukan(r.teks, 'HALAMAN ' + p + ' (' + r.status + ')');
  for (const m of [...r.teks.matchAll(/["']([^"']*\/_next\/static\/[^"']+\.js)["']/g)]) kerangka.set(m[1], 1);
}

// Analisis bundel JS (tempat nama model sering muncul)
console.log('\n=== BUNDEL JS (' + js.length + ') ===');
let gab = '';
for (const u of js.slice(0, 60)) {
  const r = await ambil(u.startsWith('http') ? u : BASE + u);
  gab += '\n' + r.teks;
}
console.log('total byte JS:', gab.length);
writeFileSync('js-bundle.txt', gab);
temukan(gab, 'BUNDEL JS');
