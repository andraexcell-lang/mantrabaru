// ============================================================================
// LOG PEMAKAIAN AI — mencatat setiap panggilan ke penyedia AI (model, token,
// durasi, biaya kredit, status) supaya admin bisa memantau dari /dashboard/admin/ai.
// Disimpan paling banyak 30 entri terakhir di db.ai.log.
// ============================================================================
import { uid, now } from './db.js';

export const MAKS_LOG = 30;

export function catatLogAi(db, entri = {}) {
  if (!db) return null;
  db.ai = db.ai || {};
  db.ai.log = db.ai.log || [];
  const baris = {
    id: uid('ai-'),
    at: now(),
    jenis: entri.jenis || 'tulis',
    penyedia: entri.penyedia || '',
    model: entri.model || '',
    penyediaUrl: entri.penyediaUrl || '',
    pengguna: entri.pengguna || '',
    proyek: entri.proyek || '',
    sub: entri.sub || '',
    tokenMasuk: Number(entri.tokenMasuk || 0),
    tokenKeluar: Number(entri.tokenKeluar || 0),
    kredit: Number(entri.kredit || 0),
    kata: Number(entri.kata || 0),
    paragraf: Number(entri.paragraf || 0),
    ms: Number(entri.ms || 0),
    ok: entri.ok !== false,
    catatan: String(entri.catatan || '').slice(0, 300),
  };
  db.ai.log.unshift(baris);
  if (db.ai.log.length > MAKS_LOG) db.ai.log.length = MAKS_LOG;
  return baris;
}

// Perkiraan token bila penyedia tidak mengirim usage (streaming sering kosong).
export function perkiraToken(teks = '', prompt = '') {
  const hitung = (s) => Math.round(String(s).length / 4);
  return { masuk: hitung(prompt), keluar: hitung(teks) };
}

export function ringkasPemakaian(db) {
  const log = db?.ai?.log || [];
  const token = log.reduce((a, l) => a + (l.tokenMasuk || 0) + (l.tokenKeluar || 0), 0);
  const kredit = log.reduce((a, l) => a + (l.kredit || 0), 0);
  return {
    panggilan: log.length,
    token,
    kredit,
    gagal: log.filter((l) => l.ok === false).length,
    terakhir: log[0]?.at || '',
  };
}
