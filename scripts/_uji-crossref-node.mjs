const u = 'https://api.crossref.org/works/10.1037/0003-066X.55.1.5';
const t0 = Date.now();
try {
  const r = await fetch(u, { headers: { 'User-Agent': 'MantraRiset/1.0 (mailto:andraexcell@gmail.com)' }, signal: AbortSignal.timeout(40000) });
  const j = await r.json();
  console.log('status', r.status, 'ms', Date.now() - t0, 'judul:', j?.message?.title?.[0]?.slice(0, 50));
} catch (e) {
  console.log('GAGAL ms', Date.now() - t0, String(e?.message || e));
}