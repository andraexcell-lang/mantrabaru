// Analisis berkas HTML live (hasil curl) untuk jejak provider/model AI.
import { readFileSync } from 'node:fs';

const KW = ['openai', 'gpt-4', 'gpt-5', 'gpt-3', 'gpt', 'chatgpt', 'gemini', 'claude', 'anthropic', 'deepseek', 'groq', 'mistral', 'llama', 'qwen', 'ollama', 'openrouter', 'together', 'tokenharbor', 'perplexity', 'grok', 'xai', 'cohere', 'huggingface', 'replicate', 'fal.ai', 'stability', 'elevenlabs', 'semantic scholar', 'crossref', 'sinta', 'scopus', 'turnitin', 'api key', 'kunci api', 'apikey', 'chat/completions', '/v1/', 'model gratis', 'gpt-4o-mini', 'gemini-2', 'gemini-1.5', 'claude-3', 'llama-3', 'llama3', 'llm', 'kecerdasan buatan'];

function grep(teks, label) {
  const T = teks.toLowerCase();
  const hits = {};
  for (const k of KW) { const n = T.split(k).length - 1; if (n) hits[k] = n; }
  const entri = Object.entries(hits).sort((a, b) => b[1] - a[1]);
  console.log(`\n### ${label} (${teks.length} byte)`);
  if (!entri.length) { console.log('   (tidak ada jejak)'); return; }
  console.log('   ' + entri.map(([k, n]) => `${k}×${n}`).join(', '));
}

function konteks(teks, kata, max = 6) {
  const re = new RegExp('(.{70}' + kata.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '.{70})', 'gi');
  const m = [...teks.matchAll(re)].map((x) => x[1].replace(/\s+/g, ' '));
  console.log(`   — konteks "${kata}" (${m.length}):`);
  m.slice(0, max).forEach((c) => console.log('     • ' + c));
}

for (const f of ['live-home.html', 'live-harga.html', 'live-faq.html']) {
  const t = readFileSync(f, 'utf8');
  grep(t, f);
}

const home = readFileSync('live-home.html', 'utf8');
const faq = readFileSync('live-faq.html', 'utf8');
const harga = readFileSync('live-harga.html', 'utf8');

console.log('\n================= KONTEKS PENTING =================');
for (const k of ['gpt', 'gemini', 'claude', 'deepseek', 'llama', 'model', 'openai', 'anthropic', 'kecerdasan buatan', 'llm']) {
  konteks(home + '\n' + faq + '\n' + harga, k, 4);
}

console.log('\n=== SEMUA SRC SKRIP JS (dari 3 halaman) ===');
const js = new Set();
for (const t of [home, faq, harga]) for (const m of t.matchAll(/src="([^"]+\/_next\/static\/[^"]+\.js)"/g)) js.add(m[1]);
console.log([...js].join('\n'));
