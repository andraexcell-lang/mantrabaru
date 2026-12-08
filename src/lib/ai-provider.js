// ============================================================================
// PROVIDER AI (OpenAI-compatible) — inti mesin "AI sungguhan" untuk replika.
// Mendukung: Ollama lokal (gratis/offline), OpenAI, Groq, Google Gemini
// (endpoint OpenAI-compatible), atau server kustom apa pun yang bicara
// /chat/completions. Konfigurasi disimpan di db.ai (diatur di /dashboard/admin/ai).
// Tidak ada kunci yang pernah dikirim ke browser: lihat konfigPublik().
// ============================================================================

export const PENYEDIA = [
  {
    id: 'ollama',
    nama: 'Ollama (lokal, gratis, offline)',
    baseUrl: 'http://127.0.0.1:11434/v1',
    model: 'llama3.1',
    butuhKunci: false,
    catatan: 'Pasang Ollama di PC ini, lalu jalankan: ollama pull llama3.1',
  },
  {
    id: 'openai',
    nama: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    model: 'gpt-4o-mini',
    butuhKunci: true,
    catatan: 'Kunci dari platform.openai.com → API keys.',
  },
  {
    id: 'groq',
    nama: 'Groq (cepat, kuota gratis)',
    baseUrl: 'https://api.groq.com/openai/v1',
    model: 'llama-3.3-70b-versatile',
    butuhKunci: true,
    catatan: 'Kunci dari console.groq.com → API Keys.',
  },
  {
    id: 'gemini',
    nama: 'Google Gemini (endpoint OpenAI-compatible)',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    model: 'gemini-2.0-flash',
    butuhKunci: true,
    catatan: 'Kunci dari ai.google.dev → Get API key.',
  },
  {
    id: 'kustom',
    nama: 'Kustom (server OpenAI-compatible lain)',
    baseUrl: '',
    model: '',
    butuhKunci: false,
    catatan: 'Contoh LM Studio, vLLM, OpenRouter, atau stub uji di http://127.0.0.1:8787/v1',
  },
];

export const AI_DEFAULT = {
  aktif: false,
  penyedia: 'ollama',
  baseUrl: '',
  model: '',
  apiKey: '',
  suhu: 0.6,
  maxToken: 2600,
  minParagraf: 4,
  pakaiRag: true,
  timeoutMs: 180000,
  log: [],
};

export function penyediaInfo(id) {
  return PENYEDIA.find((p) => p.id === id) || PENYEDIA[0];
}

// Konfigurasi efektif: db.ai → (bila kosong) variabel lingkungan → bawaan penyedia.
export function konfigDari(db) {
  const tersimpan = (db && db.ai) || {};
  const gabung = { ...AI_DEFAULT, ...tersimpan };
  const info = penyediaInfo(gabung.penyedia);
  const envBase = process.env.MR_AI_BASE_URL || process.env.OPENAI_BASE_URL || '';
  const envKey = process.env.MR_AI_KEY || process.env.OPENAI_API_KEY || '';
  const envModel = process.env.MR_AI_MODEL || '';
  return {
    ...gabung,
    baseUrl: (gabung.baseUrl || envBase || info.baseUrl || '').replace(/\/+$/, ''),
    model: gabung.model || envModel || info.model || '',
    apiKey: gabung.apiKey || envKey || '',
    suhu: Number(gabung.suhu ?? 0.6),
    maxToken: Number(gabung.maxToken ?? 2600),
    minParagraf: Number(gabung.minParagraf ?? 4),
    butuhKunci: info.butuhKunci,
  };
}

export function aiSiap(konfig) {
  if (!konfig || !konfig.aktif) return false;
  if (!konfig.baseUrl || !konfig.model) return false;
  if (konfig.butuhKunci && !konfig.apiKey) return false;
  return true;
}

export function alasanBelumSiap(konfig) {
  if (!konfig?.aktif) return 'AI belum diaktifkan (centang "Aktifkan AI" di halaman admin).';
  if (!konfig.baseUrl) return 'Base URL penyedia belum diisi.';
  if (!konfig.model) return 'Nama model belum diisi.';
  if (konfig.butuhKunci && !konfig.apiKey) return 'API key belum diisi untuk penyedia ini.';
  return '';
}

// Aman untuk dikirim ke komponen klien: kunci hanya ditampilkan tersamar.
export function konfigPublik(db) {
  const k = konfigDari(db);
  const kunci = k.apiKey || '';
  return {
    ...k,
    apiKey: '',
    apiKeyTersamar: kunci ? `${kunci.slice(0, 3)}••••${kunci.slice(-4)}` : '',
    adaKunci: !!kunci,
    siap: aiSiap(k),
    alasan: alasanBelumSiap(k),
    penyediaNama: penyediaInfo(k.penyedia).nama,
  };
}

function headers(konfig) {
  const h = { 'Content-Type': 'application/json' };
  if (konfig.apiKey) h.Authorization = `Bearer ${konfig.apiKey}`;
  return h;
}

function pesanGalat(status, teks) {
  const potong = String(teks || '').replace(/\s+/g, ' ').slice(0, 300);
  if (status === 401 || status === 403) return `Kunci API ditolak (${status}). Periksa kembali API key di halaman admin.`;
  if (status === 404) return `Model / endpoint tidak ditemukan (404). Periksa Base URL dan nama model. ${potong}`;
  if (status === 429) return `Kuota/limit penyedia tercapai (429). Coba lagi atau ganti model. ${potong}`;
  return `Penyedia AI menolak permintaan (${status}). ${potong}`;
}

function susunBody(konfig, { sistem = '', prompt = '', suhu, maxToken, stream = false }) {
  return JSON.stringify({
    model: konfig.model,
    messages: [
      ...(sistem ? [{ role: 'system', content: sistem }] : []),
      { role: 'user', content: prompt },
    ],
    temperature: Number(suhu ?? konfig.suhu ?? 0.6),
    max_tokens: Number(maxToken ?? konfig.maxToken ?? 2600),
    stream: !!stream,
  });
}

// ---- non-streaming -----------------------------------------------------------
export async function tanyaAi(konfig, opsi = {}) {
  const mulai = Date.now();
  if (!aiSiap(konfig)) return { ok: false, galat: alasanBelumSiap(konfig) || 'AI belum siap.' };
  try {
    const res = await fetch(`${konfig.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: headers(konfig),
      body: susunBody(konfig, { ...opsi, stream: false }),
      signal: AbortSignal.timeout(Number(konfig.timeoutMs) || 180000),
    });
    const teksMentah = await res.text();
    if (!res.ok) return { ok: false, galat: pesanGalat(res.status, teksMentah), status: res.status };
    let data = {};
    try { data = JSON.parse(teksMentah); } catch { return { ok: false, galat: 'Balasan penyedia bukan JSON yang sah.' }; }
    const teks = data?.choices?.[0]?.message?.content || '';
    if (!teks) return { ok: false, galat: 'Penyedia AI mengembalikan jawaban kosong.' };
    return {
      ok: true,
      teks,
      model: data.model || konfig.model,
      token: { masuk: data?.usage?.prompt_tokens || 0, keluar: data?.usage?.completion_tokens || 0 },
      ms: Date.now() - mulai,
    };
  } catch (e) {
    return { ok: false, galat: pesanJaringan(e, konfig) };
  }
}

// ---- streaming (Server-Sent Events ala OpenAI) --------------------------------
export async function* alirkanAi(konfig, opsi = {}) {
  if (!aiSiap(konfig)) throw new Error(alasanBelumSiap(konfig) || 'AI belum siap.');
  let res;
  try {
    res = await fetch(`${konfig.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: headers(konfig),
      body: susunBody(konfig, { ...opsi, stream: true }),
      signal: AbortSignal.timeout(Number(konfig.timeoutMs) || 300000),
    });
  } catch (e) {
    throw new Error(pesanJaringan(e, konfig));
  }
  if (!res.ok) throw new Error(pesanGalat(res.status, await res.text()));

  const pembaca = res.body?.getReader();
  if (!pembaca) {
    // penyedia mengabaikan stream → kirim sekaligus
    const data = await res.json().catch(() => ({}));
    const t = data?.choices?.[0]?.message?.content || '';
    if (t) yield t;
    return;
  }
  const dekoder = new TextDecoder();
  let sisa = '';
  while (true) {
    const { value, done } = await pembaca.read();
    if (done) break;
    sisa += dekoder.decode(value, { stream: true });
    const baris = sisa.split(/\r?\n/);
    sisa = baris.pop() || '';
    for (const b of baris) {
      const t = b.trim();
      if (!t.startsWith('data:')) continue;
      const isi = t.slice(5).trim();
      if (!isi || isi === '[DONE]') continue;
      try {
        const j = JSON.parse(isi);
        const d = j?.choices?.[0]?.delta?.content || j?.choices?.[0]?.message?.content || '';
        if (d) yield d;
      } catch {}
    }
  }
}

// ---- uji sambungan (dipakai tombol "Uji sambungan" di admin) --------------------
export async function ujiAi(konfig) {
  const r = await tanyaAi(
    { ...konfig, maxToken: Math.min(160, konfig.maxToken || 160), suhu: 0 },
    {
      sistem: 'Anda asisten teknis. Jawab sangat singkat.',
      prompt: 'Balas satu kalimat: "Koneksi AI Mantra Riset berhasil." lalu sebutkan nama modelmu.',
      maxToken: 120,
    },
  );
  if (!r.ok) return r;
  return { ok: true, cuplikan: r.teks.trim().slice(0, 400), model: r.model, ms: r.ms, token: r.token };
}

function pesanJaringan(e, konfig) {
  const asli = String(e?.message || e);
  if (/ECONNREFUSED|fetch failed|Failed to fetch/i.test(asli)) {
    return `Tidak bisa menghubungi ${konfig.baseUrl}. Untuk Ollama pastikan aplikasinya berjalan (ollama serve) dan model sudah di-pull.`;
  }
  if (/timeout|aborted/i.test(asli)) return `Waktu habis menunggu ${konfig.baseUrl} (${Math.round((konfig.timeoutMs || 180000) / 1000)} detik).`;
  return `Gagal memanggil penyedia AI: ${asli}`;
}