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
    id: 'deepseek',
    nama: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com/v1',
    model: 'deepseek-chat',
    butuhKunci: true,
    catatan: 'Kunci dari platform.deepseek.com → API keys. Murah, kuat untuk Bahasa Indonesia.',
  },
  {
    id: 'openrouter',
    nama: 'OpenRouter (agregator banyak model)',
    baseUrl: 'https://openrouter.ai/api/v1',
    model: 'meta-llama/llama-3.3-70b-instruct:free',
    butuhKunci: true,
    catatan: 'Kunci dari openrouter.ai/keys. Satu kunci untuk puluhan model (ada yang gratis).',
  },
  {
    id: 'tokenharbor',
    nama: 'TokenHarbor / agregator sejenis',
    baseUrl: 'https://tokenharbor.ai/v1',
    model: 'deepseek-v4.1-flash',
    butuhKunci: true,
    catatan: 'Kunci berawalan thk_live_. Hati-hati akhiran ":free" — kuota gratisnya cepat habis; hapus ":free" untuk memakai saldo.',
  },
  {
    id: 'xai',
    nama: 'xAI Grok',
    baseUrl: 'https://api.x.ai/v1',
    model: 'grok-2-1212',
    butuhKunci: true,
    catatan: 'Kunci dari console.x.ai → API Keys.',
  },
  {
    id: 'mistral',
    nama: 'Mistral AI',
    baseUrl: 'https://api.mistral.ai/v1',
    model: 'mistral-large-latest',
    butuhKunci: true,
    catatan: 'Kunci dari console.mistral.ai → API Keys.',
  },
  {
    id: 'together',
    nama: 'Together AI (open model)',
    baseUrl: 'https://api.together.xyz/v1',
    model: 'meta-llama/Llama-3.3-70B-Instruct-Turbo',
    butuhKunci: true,
    catatan: 'Kunci dari api.together.xyz → Settings → API Keys.',
  },
  {
    id: 'lmstudio',
    nama: 'LM Studio (lokal, gratis)',
    baseUrl: 'http://127.0.0.1:1234/v1',
    model: 'local-model',
    butuhKunci: false,
    catatan: 'Buka LM Studio → tab Local Server → Start. Nama model bebas (lihat daftar model).',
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

// ---- BANYAK KUNCI + FALLBACK -------------------------------------------------
// db.aiKunci = [{ id, nama, penyedia, baseUrl, model, apiKey, aktif, prioritas }]
export function samarkanKunci(k) {
  const s = String(k || '');
  if (!s) return '';
  if (s.length <= 10) return `${s.slice(0, 3)}••••`;
  return `${s.slice(0, 4)}••••${s.slice(-4)}`;
}

// Normalisasi satu entri kunci tersimpan → konfigurasi siap pakai.
export function konfigKunci(db, item = {}) {
  const global = konfigDari(db);
  const info = penyediaInfo(item.penyedia || global.penyedia);
  return {
    ...global,
    penyedia: item.penyedia || global.penyedia,
    baseUrl: (String(item.baseUrl || '').trim() || info.baseUrl || '').replace(/\/+$/, ''),
    model: String(item.model || '').trim() || info.model,
    apiKey: String(item.apiKey || '').trim(),
    butuhKunci: info.butuhKunci,
    aktif: item.aktif !== false,
    namaKunci: item.nama || info.nama,
    idKunci: item.id || '',
  };
}

// Urutan percobaan: kunci utama dulu, lalu kunci tambahan menurut prioritas.
export function jalurAi(db) {
  const utama = konfigDari(db);
  const daftar = [];
  if (aiSiap(utama)) daftar.push({ ...utama, namaKunci: 'UTAMA' });
  const ekstra = (db?.aiKunci || [])
    .filter((k) => k && k.aktif !== false)
    .slice()
    .sort((a, b) => (Number(a.prioritas ?? 100) - Number(b.prioritas ?? 100)) || String(a.dibuat || '').localeCompare(String(b.dibuat || '')));
  for (const k of ekstra) {
    const cfg = konfigKunci(db, k);
    if (aiSiap(cfg)) daftar.push(cfg);
  }
  return daftar;
}

// Versi aman untuk klien: tanpa kunci asli.
export function ringkasKunci(db) {
  const utama = konfigDari(db);
  const baris = [
    {
      id: 'utama',
      nama: 'Kunci utama (form di atas)',
      penyedia: utama.penyedia,
      penyediaNama: penyediaInfo(utama.penyedia).nama,
      baseUrl: utama.baseUrl,
      model: utama.model,
      tersamar: samarkanKunci(utama.apiKey),
      siap: aiSiap(utama),
      aktif: !!utama.aktif,
      prioritas: 0,
      utama: true,
      alasan: alasanBelumSiap(utama),
    },
  ];
  for (const k of (db?.aiKunci || []).slice().sort((a, b) => Number(a.prioritas ?? 100) - Number(b.prioritas ?? 100))) {
    const cfg = konfigKunci(db, k);
    baris.push({
      id: k.id,
      nama: k.nama || penyediaInfo(k.penyedia).nama,
      penyedia: k.penyedia,
      penyediaNama: penyediaInfo(k.penyedia).nama,
      baseUrl: cfg.baseUrl,
      model: cfg.model,
      tersamar: samarkanKunci(k.apiKey),
      siap: aiSiap(cfg),
      aktif: k.aktif !== false,
      prioritas: Number(k.prioritas ?? 100),
      utama: false,
      alasan: alasanBelumSiap(cfg),
      terakhir: k.terakhir || null,
      statusTerakhir: k.statusTerakhir || '',
    });
  }
  return baris;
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
  if (status === 402) {
    return `Saldo/kuota akun penyedia habis (402). Isi ulang saldo di dasbor penyedia, atau pilih model lain / penyedia gratis (Ollama). ${potong}`;
  }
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
async function cobaTanya(konfig, opsi = {}) {
  const mulai = Date.now();
  if (!aiSiap(konfig)) return { ok: false, galat: alasanBelumSiap(konfig) || 'AI belum siap.', penyedia: konfig.penyedia, model: konfig.model };
  try {
    const res = await fetch(`${konfig.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: headers(konfig),
      body: susunBody(konfig, { ...opsi, stream: false }),
      signal: AbortSignal.timeout(Number(konfig.timeoutMs) || 180000),
    });
    const teksMentah = await res.text();
    if (!res.ok) return { ok: false, galat: pesanGalat(res.status, teksMentah), status: res.status, penyedia: konfig.penyedia, model: konfig.model };
    let data = {};
    try { data = JSON.parse(teksMentah); } catch { return { ok: false, galat: 'Balasan penyedia bukan JSON yang sah.', penyedia: konfig.penyedia, model: konfig.model }; }
    const teks = data?.choices?.[0]?.message?.content || '';
    if (!teks) return { ok: false, galat: 'Penyedia AI mengembalikan jawaban kosong.', penyedia: konfig.penyedia, model: konfig.model };
    return {
      ok: true,
      teks,
      model: data.model || konfig.model,
      penyedia: konfig.penyedia,
      penyediaUrl: konfig.baseUrl,
      namaKunci: konfig.namaKunci || '',
      token: { masuk: data?.usage?.prompt_tokens || 0, keluar: data?.usage?.completion_tokens || 0 },
      ms: Date.now() - mulai,
    };
  } catch (e) {
    return { ok: false, galat: pesanJaringan(e, konfig), penyedia: konfig.penyedia, model: konfig.model };
  }
}

// Menerima SATU konfigurasi ATAU daftar konfigurasi (sistem fallback kunci).
// Bila kunci ke-1 kena 401/402/429/jaringan, otomatis lanjut ke kunci berikutnya.
export async function tanyaAi(konfig, opsi = {}) {
  const daftar = (Array.isArray(konfig) ? konfig : [konfig]).filter(Boolean);
  if (!daftar.length) return { ok: false, galat: 'Belum ada konfigurasi AI.' };
  const percobaan = [];
  for (const k of daftar) {
    const r = await cobaTanya(k, opsi);
    percobaan.push({ nama: k.namaKunci || penyediaInfo(k.penyedia).nama, penyedia: k.penyedia, model: k.model, ok: r.ok, galat: r.galat || '', status: r.status || 0 });
    if (r.ok) return { ...r, percobaan, cadangan: percobaan.length - 1 };
    // galat konfigurasi (belum siap) → langsung coba berikutnya juga
  }
  const terakhir = percobaan[percobaan.length - 1] || {};
  return {
    ok: false,
    galat: percobaan.length > 1
      ? `Semua ${percobaan.length} kunci AI gagal. Terakhir: ${terakhir.galat || '-'}`
      : (terakhir.galat || 'AI gagal menjawab.'),
    percobaan,
    status: terakhir.status,
  };
}

// ---- streaming (Server-Sent Events ala OpenAI) --------------------------------
async function* alirkanSatu(konfig, opsi = {}) {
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

// Pembungkus fallback: coba kunci ke-1; bila gagal SEBELUM ada teks terkirim,
// lanjut ke kunci ke-2, dst. Bila sudah terkirim sebagian, galat diteruskan apa adanya.
export async function* alirkanAi(konfig, opsi = {}) {
  const daftar = (Array.isArray(konfig) ? konfig : [konfig]).filter(Boolean);
  if (!daftar.length) throw new Error('Belum ada konfigurasi AI yang aktif.');
  const gagal = [];
  for (const k of daftar) {
    const label = k.namaKunci || penyediaInfo(k.penyedia).nama;
    let mulai = false;
    try {
      for await (const potongan of alirkanSatu(k, opsi)) {
        mulai = true;
        yield potongan;
      }
      if (mulai) return;
      gagal.push(`${label}: jawaban kosong`);
    } catch (e) {
      if (mulai) throw e;
      gagal.push(`${label}: ${e.message}`);
    }
  }
  throw new Error(
    daftar.length > 1
      ? `Semua ${daftar.length} kunci AI gagal. ${gagal[gagal.length - 1] || ''}`
      : gagal[0] || 'AI gagal menjawab.',
  );
}

// ---- daftar model ({baseUrl}/models) — dipakai tombol "Ambil daftar model" ------
// Tidak pernah melempar galat: selalu { ok, model[], jumlah } atau { ok:false, galat }.
export async function daftarModel(konfig) {
  const base = String(konfig?.baseUrl || '').replace(/\/+$/, '');
  if (!base) return { ok: false, galat: 'Base URL belum diisi.', model: [], jumlah: 0 };
  const h = { Accept: 'application/json' };
  if (konfig.apiKey) h.Authorization = `Bearer ${konfig.apiKey}`;
  try {
    const res = await fetch(`${base}/models`, { headers: h, signal: AbortSignal.timeout(20000) });
    const teksMentah = await res.text();
    if (!res.ok) {
      return { ok: false, galat: pesanGalat(res.status, teksMentah), status: res.status, model: [], jumlah: 0 };
    }
    let data = {};
    try { data = JSON.parse(teksMentah); } catch { return { ok: false, galat: 'Daftar model bukan JSON.', model: [], jumlah: 0 }; }
    const arr = Array.isArray(data) ? data : (data.data || data.models || []);
    const id = arr
      .map((m) => (typeof m === 'string' ? m : m?.id || m?.name || m?.model || ''))
      .filter(Boolean)
      .map(String);
    const unik = [...new Set(id)].sort((a, b) => a.localeCompare(b));
    return { ok: true, model: unik, jumlah: unik.length };
  } catch (e) {
    return { ok: false, galat: pesanJaringan(e, konfig), model: [], jumlah: 0 };
  }
}

function pesanJaringan(e, konfig) {
  const asli = String(e?.message || e);
  if (/ECONNREFUSED|fetch failed|Failed to fetch/i.test(asli)) {
    return `Tidak bisa menghubungi ${konfig.baseUrl}. Untuk Ollama pastikan aplikasinya berjalan (ollama serve) dan model sudah di-pull.`;
  }
  if (/timeout|aborted/i.test(asli)) return `Waktu habis menunggu ${konfig.baseUrl} (${Math.round((konfig.timeoutMs || 180000) / 1000)} detik).`;
  return `Gagal memanggil penyedia AI: ${asli}`;
}