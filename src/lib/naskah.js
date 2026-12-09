// Utilitas naskah: pembersih HTML (agar aman & rapi saat disimpan di basis data),
// penghitung kata, dan penata daftar isi naskah.
// Dipakai oleh Studio, Mode Word, ekspor DOCX, dan skrip impor.

const TAG_ISIN = 'p|h2|h3|h4|h5|strong|em|b|i|u|sup|sub|br|table|thead|tbody|tfoot|tr|th|td|ol|ul|li|a|blockquote|figure|figcaption';

// Membersihkan HTML naskah: buang skrip/gaya/svg, lepas <span>, sisakan atribut penting saja.
export function bersihNaskahHtml(html = '') {
  let t = String(html);
  t = t.replace(/<!--[\s\S]*?-->/g, '');                       // komentar
  t = t.replace(/<script[\s\S]*?<\/script>/gi, '');            // skrip
  t = t.replace(/<style[\s\S]*?<\/style>/gi, '');              // gaya
  t = t.replace(/<svg[\s\S]*?<\/svg>/gi, '');                  // ikon svg
  t = t.replace(/<\/?span[^>]*>/gi, '');                       // lepas span
  // buang atribut pada tag selain a/td/th
  t = t.replace(new RegExp(`<(${TAG_ISIN})\\b([^>]*)>`, 'gi'), (m, tag, atr) => {
    const T = tag.toLowerCase();
    if (T === 'a') {
      const href = (atr.match(/href\s*=\s*"([^"]*)"/i) || atr.match(/href\s*=\s*'([^']*)'/i) || [])[1] || '';
      return href ? `<a href="${href.replace(/"/g, '&quot;')}">` : '<a>';
    }
    if (T === 'td' || T === 'th') {
      const cs = (atr.match(/colspan\s*=\s*"(\d+)"/i) || [])[1];
      const rs = (atr.match(/rowspan\s*=\s*"(\d+)"/i) || [])[1];
      return `<${T}${cs ? ` colspan="${cs}"` : ''}${rs ? ` rowspan="${rs}"` : ''}>`;
    }
    return `<${tag}>`;
  });
  // lepas tag yang tidak diizinkan tetapi simpan isinya
  t = t.replace(new RegExp(`</?(?!${TAG_ISIN}\\b)[a-z][a-z0-9]*\\b[^>]*>`, 'gi'), '');
  t = t.replace(/\s+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return t;
}

// Teks polos dari HTML.
export function teksDari(html = '') {
  return String(html)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|h[1-6]|li|tr|div)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function hitungKata(html = '') {
  const t = teksDari(html);
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}

// Daftar seluruh bagian naskah secara berurutan (untuk daftar isi & ekspor).
export function bagianNaskah(proyek = {}) {
  const out = [];
  (proyek.depan?.halaman || []).forEach((h) => out.push({ jenis: 'depan', id: h.id, judul: h.judul || h.judulAsli, konten: h.konten || '' }));
  (proyek.bab || []).forEach((b) => {
    out.push({ jenis: 'bab', id: b.id, nomor: b.nomor, judul: b.judul, konten: '' });
    (b.sub || []).forEach((s) => out.push({ jenis: 'sub', id: s.id, nomor: b.nomor, judul: s.judul, konten: s.konten || '' }));
  });
  if ((proyek.referensi || []).length) out.push({ jenis: 'pustaka', judul: 'Daftar Pustaka', konten: '' });
  (proyek.lampiran?.sub || []).forEach((s) => out.push({ jenis: 'lampiran', id: s.id, judul: s.judul, konten: s.konten || '' }));
  return out;
}

// Jumlah kata seluruh naskah (depan + bab + lampiran).
export function totalKata(proyek = {}) {
  let n = 0;
  (proyek.depan?.halaman || []).forEach((h) => { n += hitungKata(h.konten); });
  (proyek.bab || []).forEach((b) => (b.sub || []).forEach((s) => { n += hitungKata(s.konten); }));
  (proyek.lampiran?.sub || []).forEach((s) => { n += hitungKata(s.konten); });
  return n;
}

// Sitasi bergaya (Penulis, Tahun) yang terdeteksi di seluruh naskah.
export function deteksiSitasi(proyek = {}) {
  const t = [
    (proyek.depan?.halaman || []).map((h) => h.konten).join(' '),
    (proyek.bab || []).map((b) => (b.sub || []).map((s) => s.konten).join(' ')).join(' '),
  ].join(' ');
  const k = teksDari(t);
  return (k.match(/\([A-Z][A-Za-z&.,\-\s]{2,80}?\d{4}[a-z]?\)/g) || []).length;
}

export const ROMAWI = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
export const romawi = (n) => ROMAWI[Number(n)] || String(n);
