// Analisis lanjutan: (a) pola tag script live-home, (b) jejak AI pada SEMUA capture dashboard live.
import { readFileSync, readdirSync } from 'node:fs';

function uniq(a) { return [...new Set(a)]; }

// ---- (a) home ----
const home = readFileSync('live-home.html', 'utf8');
const scripts = uniq([...home.matchAll(/<script[^>]*?\ssrc=(?:"([^"]+)"|([^\s>]+))/g)].map((m) => m[1] || m[2]));
console.log('=== live-home: <script src> (' + scripts.length + ') ===');
scripts.slice(0, 20).forEach((s) => console.log('  ' + s));
const nextRefs = uniq([...home.matchAll(/["'(\s](\/_next\/static\/[A-Za-z0-9._\/-]+\.js)/g)].map((m) => m[1]));
console.log('=== live-home: ref _next js (' + nextRefs.length + ') ===');
nextRefs.slice(0, 20).forEach((s) => console.log('  ' + s));
const apiRefs = uniq([...home.matchAll(/["'`](\/api\/[A-Za-z0-9._\/-]+)/g)].map((m) => m[1]));
console.log('=== live-home: ref /api (' + apiRefs.length + ') ===');
apiRefs.slice(0, 30).forEach((s) => console.log('  ' + s));

// ---- (b) semua capture dashboard live ----
const DIR = 'docs/live-capture/fresh';
const files = readdirSync(DIR).filter((f) => f.endsWith('.html'));
console.log('\n=== CAPTURE DASHBOARD LIVE: ' + files.length + ' berkas ===');
const KW = ['openai', 'gpt-4', 'gpt-5', 'gpt', 'chatgpt', 'gemini', 'claude', 'anthropic', 'deepseek', 'groq', 'mistral', 'llama', 'qwen', 'ollama', 'openrouter', 'grok', 'xai', 'cohere', 'tokenharbor', 'chat/completions', 'model:', 'apiKey', 'api_key', 'kunci api', 'pilih model', 'ganti model', 'model ai'];
const perFile = {};
const semuaApi = new Map();
for (const f of files) {
  const t = readFileSync(DIR + '/' + f, 'utf8');
  const T = t.toLowerCase();
  const hit = {};
  for (const k of KW) { const n = T.split(k).length - 1; if (n) hit[k] = n; }
  if (Object.keys(hit).length) perFile[f] = hit;
  for (const m of t.matchAll(/["'`](\/api\/[A-Za-z0-9._\/-]+)/g)) semuaApi.set(m[1], (semuaApi.get(m[1]) || 0) + 1);
}
console.log('berkas dengan jejak:', Object.keys(perFile).length);
for (const [f, h] of Object.entries(perFile)) console.log('  ' + f + ' → ' + JSON.stringify(h));
console.log('\n=== SEMUA /api yang dirujuk capture (' + semuaApi.size + ') ===');
[...semuaApi.entries()].sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log('  ' + k + '  ×' + n));
