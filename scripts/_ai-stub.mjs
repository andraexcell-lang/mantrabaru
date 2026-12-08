// Stub penyedia AI "OpenAI-compatible" untuk uji end-to-end tanpa internet.
// Jalankan:  node scripts/_ai-stub.mjs   (port 8787, awalan /v1)
//
//   GET  /v1/models             → daftar model
//   POST /v1/chat/completions   → JSON biasa atau SSE bila stream:true
//
// Cocok dipakai sebagai penyedia "kustom" di halaman /dashboard/admin/ai dengan
// Base URL: http://127.0.0.1:8787/v1   dan Model: stub-akademik
import http from 'node:http';

const PORT = Number(process.env.PORT || 8787);
const MODEL = process.env.STUB_MODEL || 'stub-akademik';

function paragrafIndeks(i, topik) {
  const pola = [
    `${topik} merupakan salah satu faktor yang kerap dibahas dalam kajian manajemen sumber daya manusia. Beberapa peneliti menekankan bahwa kondisi ini berpengaruh langsung terhadap hasil kerja pegawai, terutama ketika ditinjau dari sudut pandang organisasi secara menyeluruh.`,
    `Secara konseptual, ${topik} dapat dipahami sebagai seperangkat kondisi yang memengaruhi perilaku individu di tempat kerja. Dengan demikian, pengukuran variabel ini perlu dilakukan secara hati-hati agar hasil analisis tetap menggambarkan keadaan yang sebenarnya.`,
    `Hasil kajian terdahulu menunjukkan bahwa ${topik} memiliki keterkaitan yang cukup kuat dengan kinerja. Hubungan tersebut tidak selalu bersifat langsung, tetapi dapat dimediasi atau dimoderasi oleh faktor lain yang relevan di lingkungan kerja.`,
    `Dengan memperhatikan uraian di atas, dapat disimpulkan bahwa ${topik} memegang peranan penting dalam upaya peningkatan mutu hasil kerja. Oleh karena itu, pengelolaan aspek ini perlu menjadi perhatian utama bagi pimpinan organisasi.`,
  ];
  return pola[i % pola.length];
}

function jawab(prompt = '') {
  const topik = (prompt.match(/judul[^:]*:\s*(.+)/i)?.[1] || 'variabel yang diteliti').trim().slice(0, 120);
  const jumlah = 5;
  const bagian = [];
  for (let i = 0; i < jumlah; i++) bagian.push(`<p>${paragrafIndeks(i, topik)}</p>`);
  // Bila prompt memuat DAFTAR REFERENSI (hasil RAG), kutip entri nyata — meniru
  // perilaku sitasi APA 7th yang tidak menghalusinasi.
  const refs = [...prompt.matchAll(/^\s*\d+\.\s*([^(\n]+?)\s*\((\d{4})\)\./gm)].map((m) => ({ penulis: m[1].trim(), tahun: m[2] }));
  if (refs.length) {
    bagian.push(`<p>Sejalan dengan uraian tersebut, ${refs[0].penulis} (${refs[0].tahun}) menegaskan bahwa pengelolaan variabel ini berpengaruh nyata terhadap hasil kerja pegawai.${refs[1] ? ` Hal ini diperkuat oleh ${refs[1].penulis} (${refs[1].tahun}) yang menekankan pentingnya peran organisasi.` : ''}</p>`);
  }
  return bagian.join('');
}

function kirimJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}

function bacaBody(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => (d += c));
    req.on('end', () => { try { resolve(JSON.parse(d || '{}')); } catch { resolve({}); } });
  });
}

async function tanganiChat(req, res) {
  const body = await bacaBody(req);
  const prompt = (body.messages || []).map((m) => m.content).join('\n');
  const teks = jawab(prompt);
  const id = 'chatcmpl-stub-' + Date.now();

  if (body.stream) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    const bagian = teks.match(/<p>[\s\S]*?<\/p>/g) || [teks];
    for (const p of bagian) {
      // pecah per ~40 karakter agar terasa mengalir
      for (let i = 0; i < p.length; i += 40) {
        const delta = p.slice(i, i + 40);
        res.write(`data: ${JSON.stringify({ id, object: 'chat.completion.chunk', model: MODEL, choices: [{ index: 0, delta: { content: delta }, finish_reason: null }] })}\n\n`);
        await new Promise((r) => setTimeout(r, 25));
      }
    }
    res.write(`data: ${JSON.stringify({ id, object: 'chat.completion.chunk', model: MODEL, choices: [{ index: 0, delta: {}, finish_reason: 'stop' }] })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
    return;
  }

  kirimJson(res, 200, {
    id,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: MODEL,
    choices: [{ index: 0, message: { role: 'assistant', content: teks }, finish_reason: 'stop' }],
    usage: { prompt_tokens: Math.ceil(prompt.length / 4), completion_tokens: Math.ceil(teks.length / 4), total_tokens: Math.ceil((prompt.length + teks.length) / 4) },
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://127.0.0.1:${PORT}`);
  if (req.method === 'GET' && url.pathname.endsWith('/models')) {
    return kirimJson(res, 200, { object: 'list', data: [{ id: MODEL, object: 'model', owned_by: 'stub' }] });
  }
  if (req.method === 'POST' && url.pathname.endsWith('/chat/completions')) {
    try { return await tanganiChat(req, res); }
    catch (e) { return kirimJson(res, 500, { error: { message: String(e?.message || e) } }); }
  }
  kirimJson(res, 404, { error: { message: 'Rute tidak ditemukan: ' + req.method + ' ' + url.pathname } });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`AI stub OpenAI-compatible aktif di http://127.0.0.1:${PORT}/v1  (model: ${MODEL})`);
});
