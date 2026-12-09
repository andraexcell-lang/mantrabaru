import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDb, saveDb, now } from './db.js';

// ---------------------------------------------------------------------------
// ONLYOFFICE Document Server milik replika sendiri.
//
// Halaman Mode Word mantrariset.com memuat https://docs.mantrariset.com/web-apps/
// apps/api/documents/api.js lalu membuat DocsAPI.DocEditor dengan konfigurasi
// lengkap + token JWT HS256 yang dihitung di server (payload = seluruh objek
// konfigurasi, tanpa iat/exp). Berkas .docx dilayani lewat URL bertanda tangan
// /api/mantra-word/ds/berkas/<docId>?v=&exp=&sig= dan hasil suntingan dikirim
// kembali oleh Document Server ke /api/mantra-word/ds/callback/<docId>?sig=.
//
// Di replika ini Document Server dijalankan sendiri lewat Docker
// (onlyoffice/documentserver, port 8080) sehingga editor benar-benar hidup dan
// dokumen bisa disunting, disimpan, lalu diunduh.
// ---------------------------------------------------------------------------

export function docServer() {
  return String(process.env.OO_DOCSERVER_URL || 'http://localhost:8080').replace(/\/+$/, '');
}

// Alamat replika seperti yang dilihat DARI DALAM kontainer Document Server.
// host.docker.internal menunjuk mesin ini, jadi berkas & callback bisa diambil
// oleh Document Server tanpa perlu mengekspos port ke internet.
export function basisDocServer() {
  return String(process.env.OO_HOST_BASE || 'http://host.docker.internal:3000').replace(/\/+$/, '');
}

// Rahasia HMAC/JWT bersama Document Server. Diambil dari env, jika tidak ada dari
// berkas .data/oo-jwt-secret.txt (dibuat saat kontainer dijalankan, gitignored).
export function rahasia() {
  const dariEnv = process.env.OO_JWT_SECRET;
  if (dariEnv) return String(dariEnv);
  try {
    return fs.readFileSync(path.join(process.cwd(), '.data', 'oo-jwt-secret.txt'), 'utf8').trim();
  } catch {
    return '';
  }
}

const DIR_BERKAS = () => path.join(process.cwd(), '.data', 'mantra-word');

export function berkasEdit(id, versi) {
  return path.join(DIR_BERKAS(), `${String(id).replace(/[^a-zA-Z0-9_-]/g, '')}-v${Number(versi) || 1}.docx`);
}

export function bacaBerkasEdit(id, versi) {
  try {
    const f = berkasEdit(id, versi);
    return fs.existsSync(f) ? fs.readFileSync(f) : null;
  } catch {
    return null;
  }
}

export function simpanBerkasEdit(id, versi, buf) {
  const dir = DIR_BERKAS();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(berkasEdit(id, versi), buf);
}

// --- tanda tangan URL (HMAC-SHA256, base64url) ------------------------------

function hmac(teks) {
  return crypto.createHmac('sha256', rahasia()).update(teks).digest('base64url');
}

function sama(a, b) {
  const x = Buffer.from(String(a || ''), 'utf8');
  const y = Buffer.from(String(b || ''), 'utf8');
  if (x.length !== y.length || x.length === 0) return false;
  return crypto.timingSafeEqual(x, y);
}

const MASA_BERLAKU = 60 * 60 * 24 * 3; // 3 hari, seperti masa berlaku URL berkas live

export function batasWaktu() {
  return Math.floor(Date.now() / 1000) + MASA_BERLAKU;
}

export function tandaBerkas(id, versi, exp) {
  return hmac(`berkas.${id}.${Number(versi) || 1}.${exp}`);
}

export function tandaCallback(id, exp) {
  return hmac(`callback.${id}.${exp}`);
}

export function berkasSah(id, versi, exp, sig) {
  const e = Number(exp);
  if (!Number.isFinite(e) || e * 1000 < Date.now()) return false;
  return sama(sig, tandaBerkas(id, versi, exp));
}

export function callbackSah(id, exp, sig) {
  const e = Number(exp);
  if (!Number.isFinite(e) || e * 1000 < Date.now()) return false;
  return sama(sig, tandaCallback(id, exp));
}

// --- token JWT HS256 (payload = seluruh konfigurasi editor) -----------------

export function tokenJwt(payload) {
  const kepala = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const isi = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const tanda = crypto.createHmac('sha256', rahasia()).update(`${kepala}.${isi}`).digest('base64url');
  return `${kepala}.${isi}.${tanda}`;
}

// Cap isi naskah: dipakai untuk kunci dokumen agar Document Server memuat ulang
// berkas begitu isi Studio berubah (mirip akhiran acak pada key live).
function capIsi(p) {
  let n = 0;
  for (const b of p?.bab || []) for (const s of b.sub || []) n += String(s.konten || '').length;
  for (const h of p?.depan?.halaman || []) n += String(h.konten || '').length;
  for (const s of p?.lampiran?.sub || []) n += String(s.konten || '').length;
  return n;
}

export function cincin(p) {
  return crypto
    .createHash('sha1')
    .update([p?.id, p?.wordVersi || 1, p?.wordSnap || '', p?.diperbarui || '', capIsi(p)].join('|'))
    .digest('hex')
    .slice(0, 8);
}

// --- konfigurasi editor (meniru objek `konfigurasi` + `token` live) ---------

export function buatKonfigurasi(p, { user = null, versi = 1, kembaliKe = '/dashboard/member/word' } = {}) {
  const id = p.id;
  const exp = batasWaktu();
  const urlBerkas = `${basisDocServer()}/api/mantra-word/ds/berkas/${id}?v=${versi}&exp=${exp}&sig=${tandaBerkas(id, versi, exp)}`;
  const urlCallback = `${basisDocServer()}/api/mantra-word/ds/callback/${id}?exp=${exp}&sig=${tandaCallback(id, exp)}`;

  const nama = String(user?.nama || user?.name || p.nama || 'Pengguna Mantra').trim() || 'Pengguna Mantra';
  const judul = `${String(p.judul || 'Naskah').trim()}.docx`;

  const konfigurasi = {
    document: {
      fileType: 'docx',
      key: `${id}-v${versi}-${cincin(p)}`,
      title: judul,
      url: urlBerkas,
      permissions: { edit: true, download: true, print: true, comment: true, review: true, copy: true },
    },
    documentType: 'word',
    editorConfig: {
      mode: 'edit',
      lang: 'id',
      region: 'id-ID',
      callbackUrl: urlCallback,
      user: { id: user?.id || 'tamu', name: nama },
      customization: {
        autosave: true,
        forcesave: true,
        unit: 'cm',
        zoom: 100,
        uiTheme: 'theme-classic-light',
        compactHeader: true,
        toolbarHideFileName: true,
        compactToolbar: false,
        features: { tabStyle: { mode: 'line', change: true }, tabBackground: { mode: 'toolbar', change: true } },
        toolbarNoTabs: false,
        hideRulers: false,
        hideRightMenu: false,
        macros: false,
        macrosMode: 'disable',
        plugins: true,
        help: true,
        feedback: false,
        goback: { url: kembaliKe, text: 'Mantra Word', blank: false },
      },
    },
    width: '100%',
    height: '100%',
    type: 'desktop',
  };

  return { urlPublik: docServer(), konfigurasi, token: tokenJwt(konfigurasi) };
}

// Dipakai callback: simpan salinan hasil suntingan sebagai versi baru.
export function simpanHasilSunting(id, buf) {
  const db = getDb();
  const p = db.proyek.find((x) => x.id === id);
  const baru = Number(p?.wordVersi || 1) + 1;
  simpanBerkasEdit(id, baru, buf);
  if (p) {
    p.wordVersi = baru;
    // wordSnap (salinan Word) sengaja dibuat lebih baru dari diperbarui (isi Studio)
    // sehingga penanda "Ada isi baru dari Studio" tetap padam setelah menyimpan.
    p.wordSnap = new Date().toISOString();
    saveDb();
  }
  return baru;
}
