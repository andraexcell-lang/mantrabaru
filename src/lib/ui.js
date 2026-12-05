// Utilitas tampilan bersama (server & client)
export const rp = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

export function tanggal(iso, opsi) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleDateString('id-ID', opsi || { day: 'numeric', month: 'long', year: 'numeric' });
  } catch { return String(iso); }
}

export function waktu(iso) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch { return String(iso); }
}

export function singkat(teks = '', n = 120) {
  const t = String(teks).replace(/\s+/g, ' ').trim();
  return t.length > n ? t.slice(0, n) + '…' : t;
}

export const ROMAWI = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export const romawi = (n) => ROMAWI[(Number(n) || 1) - 1] || String(n);

export function progresProyek(p) {
  const sub = (p?.bab || []).flatMap((b) => b.sub || []);
  if (!sub.length) return 0;
  const done = sub.filter((s) => s.status === 'diterima').length;
  return Math.round((done / sub.length) * 100);
}

export const WARNA_TEMA_PPT = {
  'Biru Pro': '2563EB', 'Navy Emas': '0F172A', 'Hijau Kampus': '059669',
  'Marun Akademik': '7F1D1D', 'Ungu Riset': '7C3AED', 'Teal Segar': '0D9488',
  'Oranye Energi': 'EA580C', 'Abu Elegan': '334155', 'Merah Bata': 'B91C1C',
  'Biru Langit': '0284C7', 'Hijau Lumut': '4D7C0F', 'Emas Klasik': 'C9A227',
};
