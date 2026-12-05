// Pembuat PDF minimal (tanpa dependensi) untuk laporan & ebook
const escPdf = (s) => String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

export function buildPdf({ judul = 'Dokumen', baris = [], footer = 'Mantra Riset' }) {
  const lines = [];
  lines.push({ teks: judul, size: 16, gap: 24 });
  lines.push({ teks: '', size: 11, gap: 8 });
  baris.forEach((b) => {
    if (!b) { lines.push({ teks: '', size: 11, gap: 8 }); return; }
    for (let i = 0; i < String(b).length; i += 92) lines.push({ teks: String(b).slice(i, i + 92), size: 11, gap: 16 });
  });
  lines.push({ teks: '', size: 10, gap: 12 });
  lines.push({ teks: footer, size: 9, gap: 12 });

  let y = 800;
  let content = '';
  lines.forEach((l) => {
    if (y < 60) return;
    content += `BT /F1 ${l.size} Tf 55 ${y} Td (${escPdf(l.teks)}) Tj ET\n`;
    y -= l.gap;
  });

  const objs = [];
  objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objs[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
  objs[3] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>';
  objs[4] = `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}endstream`;
  objs[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';

  let pdf = '%PDF-1.4\n';
  const offsets = [];
  for (let i = 1; i < objs.length; i++) {
    offsets[i] = Buffer.byteLength(pdf);
    pdf += `${i} 0 obj\n${objs[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objs.length}\n0000000000 65535 f \n`;
  for (let i = 1; i < objs.length; i++) pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return Buffer.from(pdf, 'latin1');
}