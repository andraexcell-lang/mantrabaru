// ============================================================================
// PEMBANGUN DOCX NASKAH LENGKAP
// Menghasilkan berkas Word setara hasil "Unduh Word" di mantrariset.com:
// halaman judul, halaman depan (kata pengantar s.d. abstract), daftar isi,
// bab & sub-bab, tabel, daftar pustaka, lampiran, serta nomor halaman
// (romawi kecil untuk halaman depan, angka untuk isi).
//
// Seluruh bentuk XML di berkas ini disusun ulang agar menyerupai byte-per-byte
// dokumen live (hasil round-trip LibreOffice): urutan elemen pPr, atribut
// spacing tanpa lineRule, rFonts 4-atribut, b/bCs eksplisit, caption fldSimple
// SEQ, tblHeader per baris, styles.xml & settings.xml verbatim, dan sebagainya.
// ============================================================================
import JSZip from 'jszip';
import { KATALOG_RUMUS } from './rumus-katalog.js';
import { stylesXml, settingsXml } from './docx-live-assets.js';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
const dec = (s = '') => String(s)
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rsquo;/g, '’').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—');
const txt = (s) => esc(dec(s));
// Teks XML: live selalu memberi xml:space="preserve" pada <w:t> berisi kalimat,
// dan polos pada teks nomor halaman daftar isi.
const T = (s, preserve = true) => `<w:t${preserve ? ' xml:space="preserve"' : ''}>${txt(s)}</w:t>`;

// Buang elemen antarmuka halaman (tombol "bukti kutipan", ikon svg) yang tidak
// boleh muncul di berkas Word; teks di dalam tombol tetap dipertahankan.
const bersihInline = (s = '') => String(s)
  .replace(/<svg\b[\s\S]*?<\/svg>/gi, '')
  .replace(/<button\b[^>]*>/gi, '')
  .replace(/<\/button>/gi, '');

export const ROMAWI = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
export const romawi = (n) => ROMAWI[Number(n)] || String(n);

// A4 live = 11905 x 16837 twips (21 x 29,7 cm dibulatkan dengan floor(×360000/635)).
const KERTAS = {
  A4: { w: 11905, h: 16837 },
  Letter: { w: 12240, h: 15840 },
  Legal: { w: 12240, h: 20160 },
  A5: { w: 8391, h: 11906 },
};

const tw = (cm) => Math.floor((Number(cm) * 360000) / 635);

// Margin live ("4-3-3-3 cm") dibaca berurutan KIRI-ATAS-KANAN-BAWAH sehingga
// menghasilkan left = 4 cm, top/right/bottom = 3 cm.
function marginDari(s = '') {
  const cm = (String(s).match(/\d+(?:[.,]\d+)?/g) || []).map((x) => Number(String(x).replace(',', '.')));
  if (cm.length >= 4) return { left: tw(cm[0]), top: tw(cm[1]), right: tw(cm[2]), bottom: tw(cm[3]) };
  if (cm.length === 1) return { left: tw(cm[0]), top: tw(cm[0]), right: tw(cm[0]), bottom: tw(cm[0]) };
  return { left: tw(4), top: tw(3), right: tw(3), bottom: tw(3) };
}

const LEBIH = (s) => (Number(s) || 1.5);

/* ------------------------- POTONGAN XML UMUM ------------------------- */
const RF = (font) => `<w:rFonts w:ascii="${font}" w:cs="${font}" w:eastAsia="${font}" w:hAnsi="${font}"/>`;
// <w:spacing> mengikuti urutan live: after, before, line (tanpa lineRule).
const sp = ({ after, before, line } = {}) => {
  const a = [];
  if (after != null) a.push(`w:after="${after}"`);
  if (before != null) a.push(`w:before="${before}"`);
  if (line != null) a.push(`w:line="${line}"`);
  return a.length ? `<w:spacing ${a.join(' ')}/>` : '';
};
// <w:ind> mengikuti urutan live: left, hanging, firstLine.
const ind = ({ left, hanging, firstLine, right } = {}) => {
  const a = [];
  if (left != null) a.push(`w:left="${left}"`);
  if (hanging != null) a.push(`w:hanging="${hanging}"`);
  if (firstLine != null) a.push(`w:firstLine="${firstLine}"`);
  if (right != null) a.push(`w:right="${right}"`);
  return a.length ? `<w:ind ${a.join(' ')}/>` : '';
};
// Urutan elemen pPr wajib mengikuti skema OOXML (dan sama dengan dokumen live).
function ppr(o = {}) {
  const t = [];
  if (o.style && o.style !== 'Normal') t.push(`<w:pStyle w:val="${o.style}"/>`);
  if (o.keepNext) t.push('<w:keepNext/>');
  if (o.pageBreakBefore) t.push('<w:pageBreakBefore/>');
  if (o.framePr) t.push(`<w:framePr ${o.framePr}/>`);
  if (o.numId) t.push(`<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${o.numId}"/></w:numPr>`);
  if (o.tabs) t.push(o.tabs);
  if (o.bidi) t.push('<w:bidi w:val="false"/>');
  if (o.spacing) t.push(o.spacing);
  if (o.ind) t.push(o.ind);
  if (o.align) t.push(`<w:jc w:val="${o.align}"/>`);
  return `<w:pPr>${t.join('')}</w:pPr>`;
}
// Paragraf kosong (spacer) persis live: <w:p><w:pPr><w:spacing …/></w:pPr></w:p>
const kosong = (spacing) => `<w:p><w:pPr>${spacing}</w:pPr></w:p>`;

/* ---------------------------- INLINE → RUN ---------------------------- */
// Mengubah potongan HTML inline menjadi daftar run (tebal, miring, garis bawah,
// sub/sup, tautan) yang kemudian diserialkan oleh runXml().
function runs(html = '', o = {}) {
  const base = { b: !!o.bold, i: !!o.italic, sz: o.sz || 24 };
  const t = String(html).replace(/<br\s*\/?>/gi, '\u0001');
  const re = /<(\/?)(strong|b|em|i|u|sup|sub|a)\b([^>]*)>/gi;
  const st = { b: 0, i: 0, u: 0, sup: 0, sub: 0, a: 0 };
  let href = '';
  const out = [];
  let last = 0;
  const dorong = (teks) => {
    if (!teks) return;
    const potong = teks.split('\u0001');
    potong.forEach((bagian, idx) => {
      if (idx > 0) out.push({ br: true });
      if (!bagian) return;
      out.push({
        text: bagian,
        b: base.b || st.b > 0 || st.a > 0,
        i: base.i || st.i > 0,
        u: st.u > 0 || st.a > 0,
        va: st.sup > 0 ? 'superscript' : st.sub > 0 ? 'subscript' : '',
        sz: base.sz,
        href: st.a > 0 ? href : '',
      });
    });
  };
  let m;
  while ((m = re.exec(t))) {
    dorong(t.slice(last, m.index));
    last = m.index + m[0].length;
    const tutup = m[1] === '/';
    const tag = m[2].toLowerCase();
    if (tag === 'a') {
      if (!tutup) { st.a += 1; href = (m[3].match(/href\s*=\s*"([^"]*)"/i) || [])[1] || ''; }
      else { st.a = Math.max(0, st.a - 1); if (!st.a) href = ''; }
    } else if (tag === 'strong' || tag === 'b') st.b += tutup ? -1 : 1;
    else if (tag === 'em' || tag === 'i') st.i += tutup ? -1 : 1;
    else if (tag === 'u') st.u += tutup ? -1 : 1;
    else if (tag === 'sup') st.sup += tutup ? -1 : 1;
    else if (tag === 'sub') st.sub += tutup ? -1 : 1;
  }
  dorong(t.slice(last));
  return out;
}

// Serialisasi satu run. Mode menentukan bentuk rPr persis seperti live:
//   prose/list : <w:b w:val="false"/><w:bCs w:val="false"/> bila tidak tebal
//   cell       : sama, ukuran 11 pt (sz22)
//   heading    : <w:b/><w:bCs/> selalu (Heading3/Heading4)
//   caption    : <w:b/><w:bCs/> selalu, plus miring bila perlu
//   ref        : tanpa elemen b sama sekali
function runXml(r, font, opt = {}) {
  const mode = opt.mode || 'prose';
  const sz = r.sz || opt.sz || (mode === 'cell' ? 22 : 24);
  if (r.br && !r.text) return '<w:r><w:br/></w:r>';
  const a = ['<w:rPr>'];
  if (r.link || r.href) a.push('<w:rStyle w:val="Hyperlink"/>');
  a.push(RF(font));
  if (mode === 'heading' || mode === 'caption') a.push('<w:b/><w:bCs/>');
  else if (mode === 'ref') { if (r.b) a.push('<w:b/><w:bCs/>'); }
  else a.push(r.b ? '<w:b/><w:bCs/>' : '<w:b w:val="false"/><w:bCs w:val="false"/>');
  if (r.i) a.push('<w:i/><w:iCs/>');
  if (r.u) a.push('<w:u w:val="single"/>');
  if (r.va) a.push(`<w:vertAlign w:val="${r.va}"/>`);
  a.push(`<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>`);
  a.push('</w:rPr>');
  return `<w:r>${a.join('')}${T(r.text)}</w:r>`;
}

/* --------------------------- PARAGRAF --------------------------- */
// Mode paragraf mengikuti bentuk pPr dokumen live:
//   prose : bidi false + spacing 0/0/line + ind firstLine 720 + jc both
//   ref   : spacing 0/0/line + ind left/hanging 720 + jc both (tanpa bidi)
//   cell  : bidi false + spacing 20/20/line (tanpa ind & jc)
//   list  : pStyle ListParagraph + numPr + bidi + spacing + jc
//   plain : hanya yang diberikan pemanggil
function paragraf(html = '', o = {}) {
  const font = o.font || 'Times New Roman';
  const mode = o.mode || 'prose';
  const sz = o.sz || 24;
  const garis = o.line != null ? o.line : mode === 'cell' ? 240 : 360;
  const bawaan = {
    prose: { bidi: true, spacing: sp({ after: 0, before: 0, line: garis }), ind: ind({ firstLine: 720 }), align: 'both' },
    ref: { spacing: sp({ after: 0, before: 0, line: garis }), ind: ind({ left: 720, hanging: 720 }), align: 'both' },
    cell: { bidi: true, spacing: sp({ after: 20, before: 20, line: garis }) },
    list: { style: 'ListParagraph', bidi: true, spacing: sp({ after: 0, before: 0, line: garis }), align: 'both' },
    plain: {},
  }[mode] || {};
  const p = ppr({
    style: o.style || bawaan.style,
    numId: o.numId,
    keepNext: o.keepNext,
    pageBreakBefore: o.pageBreakBefore,
    framePr: o.framePr,
    tabs: o.tabs,
    bidi: o.bidi !== undefined ? o.bidi : bawaan.bidi,
    spacing: o.spacing !== undefined ? o.spacing : bawaan.spacing,
    ind: o.ind !== undefined ? o.ind : bawaan.ind,
    align: o.align !== undefined ? o.align : bawaan.align,
  });
  const daftar = o.runs || runs(html, { sz });
  return `<w:p>${p}${daftar.map((r) => runXml(r, font, { mode: o.runMode || mode, sz })).join('')}</w:p>`;
}
const para = paragraf; // alias lama

const judulSub = (j) => String(j || '').replace(/^(\d+(?:\.\d+)*)\s+/, (m, p) => `${p}  `);

/* --------------------- HALAMAN JUDUL (cover) --------------------- */
// Menyalin tata letak cover dokumen live: satu paragraf berisi "SKRIPSI" + br +
// judul, jeda, pengantar gelar, penyusun, lalu identitas prodi/fakultas/kampus.
function coverXml(proyek = {}, { font = 'Times New Roman', jenis = 'SKRIPSI' } = {}) {
  const R = (teks, { bold = false, sz = 24, br = false } = {}) =>
    `<w:r><w:rPr>${RF(font)}${bold ? '<w:b/><w:bCs/>' : ''}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>${br ? '<w:br/>' : ''}${T(teks)}</w:r>`;
  const P = (spacing, runsXml) => `<w:p><w:pPr>${spacing}<w:jc w:val="center"/></w:pPr>${runsXml}</w:p>`;
  const upp = (s) => String(s || '').toUpperCase();
  const keluar = [];
  // 1. SKRIPSI / judul — live menyisipkan satu baris kosong di antaranya
  //    (run sz 24 berisi <w:br/> + <w:t/> kosong), jadi disamakan persis.
  keluar.push(P(sp({ after: 0, before: 600, line: 360 }),
    R(jenis, { bold: true, sz: 28 }) + R('', { br: true }) + R(upp(proyek.judul), { bold: true, sz: 28, br: true })));
  // 2. jeda
  keluar.push(kosong(sp({ before: 600 })));
  // 3. pengantar gelar
  keluar.push(P(sp({ after: 0, before: 240, line: 360 }),
    R('Diajukan untuk memenuhi salah satu syarat memperoleh gelar akademik')));
  // 4. penyusun
  keluar.push(P(sp({ after: 0, before: 480, line: 360 }),
    R('Disusun oleh:') + R(String(proyek.nama || ''), { bold: true, br: true }) + R(`NIM. ${proyek.nim || '—'}`, { br: true })));
  // 5. identitas
  keluar.push(P(sp({ after: 0, before: 480, line: 360 }),
    R(upp(proyek.jurusan), { bold: true }) + R(upp(proyek.fak), { bold: true, br: true })
    + R(upp(proyek.kampus), { bold: true, br: true }) + R(String(proyek.tahun || new Date().getFullYear()), { bold: true, br: true })));
  return keluar.join('');
}

/* ------------------ EKOR TANDA TANGAN (halaman depan) ------------------ */
// Live menempatkan blok tanda tangan pada bingkai (framePr) rata kanan-bawah.
const FRAME_TTD = 'w:w="4251" w:h="0" w:hAnchor="margin" w:vAnchor="margin" w:hRule="auto" w:xAlign="right" w:yAlign="bottom" w:wrap="notBeside"';
function ttdPar(teks = '', { font = 'Times New Roman', sz = 24 } = {}) {
  const isi = teks
    ? `<w:r><w:rPr>${RF(font)}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>${T(teks)}</w:r>`
    : '';
  return `<w:p><w:pPr><w:framePr ${FRAME_TTD}/><w:jc w:val="center"/></w:pPr>${isi}</w:p>`;
}
function ttdEkor(judul, proyek = {}, { font = 'Times New Roman' } = {}) {
  const j = String(judul || '').toUpperCase();
  const nama = String(proyek.nama || '');
  const nim = String(proyek.nim || '');
  const konfig = {
    'KATA PENGANTAR': ['(Kota), 2026', 'Penulis,', '', '', nama],
    'LEMBAR PERSETUJUAN': ['Menyetujui,', '', 'Dosen Pembimbing', '', '', '(........................................)'],
    'LEMBAR PENGESAHAN': ['Mengesahkan,', '', 'Dosen Pembimbing', '', '', '(........................................)', '', 'Mengetahui,', '',
      `Ketua Program Studi ${proyek.jurusan || ''}`, '', '', '(........................................)'],
    'LEMBAR PERNYATAAN KEASLIAN': ['(Kota), 2026', 'Yang menyatakan,', '', '', nama, `NIM ${nim}`],
  };
  const baris = konfig[j];
  if (!baris) return '';
  return kosong(sp({ before: 360 })) + baris.map((t) => ttdPar(t, { font })).join('');
}

/* ------------------- CAPTION (Tabel/Gambar + field SEQ) ------------------- */
// Live menulis caption sebagai "Gambar 2." + fldSimple SEQ (+ hasil cache) + judul,
// bold 12pt, rata tengah, spasi before 120 / after 40. Caption tabel dibubuhi
// <w:bidi w:val="false"/>; caption gambar (di dalam <figure>) tidak.
function captionXml(teks = '', { font = 'Times New Roman', sz = 24, bidi = true } = {}) {
  const p = `<w:pPr>${bidi ? '<w:bidi w:val="false"/>' : ''}${sp({ after: 40, before: 120, line: 360 })}<w:jc w:val="center"/></w:pPr>`;
  const m = String(teks).match(/^(Tabel|Gambar)\s+([A-Za-z]?\d+)\.(\d+)\s*([\s\S]*)$/);
  if (!m) {
    const isi = runs(teks, { bold: true, sz }).map((r) => runXml(r, font, { mode: 'caption', sz })).join('');
    return `<w:p>${p}${isi}</w:p>`;
  }
  const [, label, bab, n, sisa] = m;
  const kepala = `<w:r><w:rPr>${RF(font)}<w:b/><w:bCs/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>${T(`${label} ${bab}.`)}</w:r>`;
  const nomor = `<w:fldSimple w:instr="SEQ ${label} \\s 1 \\* ARABIC"><w:r>${T(n)}</w:r></w:fldSimple>`;
  const ekor = sisa
    ? (sisa.includes('<') || /<[a-z][^>]*>/i.test(sisa)
      ? runs(' ' + sisa, { bold: true, sz }).map((r) => runXml(r, font, { mode: 'caption', sz })).join('')
      : `<w:r><w:rPr>${RF(font)}<w:b/><w:bCs/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>${T(' ' + sisa)}</w:r>`)
    : '';
  return `<w:p>${p}${kepala}${nomor}${ekor}</w:p>`;
}

/* ------------------- PARAGRAF HEADING (gaya live) ------------------- */
// Heading1/Heading2 memakai pPr minimalis dan run TANPA rPr (format dari styles.xml).
// Heading3/Heading4 memakai <w:bidi w:val="false"/> dan run bold 12pt eksplisit.
function headXml(teks = '', gaya = 'Heading1', o = {}) {
  const font = o.font || 'Times New Roman';
  const sz = o.sz || 24;
  const perluRpr = gaya === 'Heading3' || gaya === 'Heading4' || o.bold;
  const rpr = perluRpr ? `<w:rPr>${RF(font)}<w:b/><w:bCs/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr>` : '';
  const p = ppr({
    style: gaya,
    pageBreakBefore: o.pageBreakBefore,
    spacing: o.before != null ? sp({ before: o.before }) : undefined,
    bidi: gaya === 'Heading3' || gaya === 'Heading4',
  });
  const bagian = String(teks).split(/<br\s*\/?>/i);
  const isi = bagian.map((b, i) => `<w:r>${rpr}${i ? '<w:br/>' : ''}${T(b)}</w:r>`).join('');
  return `<w:p>${p}${isi}</w:p>`;
}

/* ---------------------------- TABEL ---------------------------- */
// Lebar kolom live berasal dari autofit LibreOffice (tidak dapat ditiru persis),
// jadi dipakai heuristik proporsional isi sel agar tabel tetap rapi.
function bagiKolom(sel, kolom, total) {
  const bobot = new Array(kolom).fill(0);
  sel.forEach((r, ri) => {
    let c = 0;
    r.forEach((sel_) => {
      const t = teksPolos(sel_.isi);
      const kata = t.split(/\s+/).filter(Boolean);
      const terpanjang = kata.reduce((a, w) => Math.max(a, w.length), 0);
      let b = Math.max(terpanjang, Math.min(t.length / (ri === 0 ? 1 : 2.5), 34), 4) + 2;
      b = Math.min(b, 44);
      const per = b / sel_.colspan;
      for (let k = 0; k < sel_.colspan && c + k < kolom; k += 1) bobot[c + k] = Math.max(bobot[c + k], per);
      c += sel_.colspan;
    });
  });
  const jumlah = bobot.reduce((a, b) => a + b, 0) || 1;
  const min = Math.max(420, Math.floor(total / (kolom * 3)));
  const w = bobot.map((b) => Math.max(min, Math.floor((b / jumlah) * total)));
  let sisa = total - w.reduce((a, b) => a + b, 0);
  while (sisa !== 0) {
    const i = sisa > 0 ? w.indexOf(Math.max(...w)) : w.indexOf(Math.max(...w));
    const delta = sisa > 0 ? Math.min(sisa, 40) : Math.max(sisa, -40);
    if (w[i] + delta < min) break;
    w[i] += delta;
    sisa -= delta;
  }
  return w;
}

function tabel(html = '', { font = 'Times New Roman', lebar = 7938, sz = 22 } = {}) {
  const baris = [...String(html).matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) => m[1]);
  if (!baris.length) return '';
  const sel = baris.map((b) => [...b.matchAll(/<(t[hd])\b([^>]*)>([\s\S]*?)<\/\1>/gi)].map((c) => ({
    th: c[1].toLowerCase() === 'th',
    isi: /^[-–—]$/.test(teksPolos(c[3]).trim()) ? '' : bersihInline(c[3]),
    colspan: Number((c[2].match(/colspan\s*=\s*"(\d+)"/i) || [])[1] || 1),
  })));
  const kolom = Math.max(...sel.map((r) => r.reduce((a, c) => a + c.colspan, 0)), 1);
  const lebarSel = bagiKolom(sel, kolom, lebar);
  const tblW = lebarSel.reduce((a, b) => a + b, 0);
  const garis = kolom <= 4 ? 360 : 240;
  const tblBorder = ['top', 'left', 'bottom', 'right', 'insideH', 'insideV']
    .map((s) => `<w:${s} w:val="single" w:color="auto" w:sz="4"/>`).join('');
  const tcBorder = ['top', 'left', 'bottom', 'right']
    .map((s) => `<w:${s} w:val="single" w:color="000000" w:sz="4"/>`).join('');
  const barisXml = sel.map((r, ri) => {
    const header = ri === 0;
    let c = 0;
    const tc = r.map((cell) => {
      const w = lebarSel[Math.min(c, kolom - 1)] + (cell.colspan > 1
        ? lebarSel.slice(c + 1, c + cell.colspan).reduce((a, b) => a + b, 0) || 0 : 0);
      c += cell.colspan;
      const isi = paragraf('', {
        font, sz, mode: 'cell', line: garis, runMode: 'cell',
        runs: runs(cell.isi, { sz, bold: cell.th }),
      });
      return `<w:tc><w:tcPr><w:tcW w:type="dxa" w:w="${w}"/>${cell.colspan > 1 ? `<w:gridSpan w:val="${cell.colspan}"/>` : ''}<w:tcBorders>${tcBorder}</w:tcBorders></w:tcPr>${isi}</w:tc>`;
    }).join('');
    return `<w:tr><w:trPr><w:tblHeader${header ? '' : ' w:val="false"'}/></w:trPr>${tc}</w:tr>`;
  }).join('');
  return `<w:tbl><w:tblPr><w:tblW w:type="dxa" w:w="${tblW}"/><w:tblBorders>${tblBorder}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr>`
    + `<w:tblGrid>${lebarSel.map((w) => `<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>${barisXml}</w:tbl>`
    + kosong(sp({ after: 60 }));
}

/* ---------------------- BLOK HTML → XML ---------------------- */
function blokXml(html = '', o = {}) {
  const { font, line, sz = 24 } = o;
  html = bersihInline(html);
  const keluar = [];
  let h3num = null; // nomor sub-sub-bab aktif (mis. "3.5.2"), untuk penomoran Heading4
  const re = /<(table|ul|ol|p|h[2-6]|blockquote|figure)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let last = 0;
  let m;
  while ((m = re.exec(html))) {
    const sisa = String(html).slice(last, m.index).replace(/<[^>]+>/g, ' ').trim();
    if (sisa) keluar.push(paragraf(sisa, { font, line, sz }));
    last = m.index + m[0].length;
    const tag = m[1].toLowerCase();
    const isi = m[2];
    if (tag === 'table') { keluar.push(tabel(m[0], { font, sz: sz - 2 })); continue; }
    if (tag === 'ul' || tag === 'ol') {
      const butir = [...isi.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((x) => x[1]);
      // SATU numId untuk seluruh daftar (live memakai satu numId per daftar agar
      // setiap butir berurutan 1., 2., 3., …).
      const numId = o.nomor ? o.nomor() : 0;
      butir.forEach((b) => {
        keluar.push(paragraf('', {
          font, line, mode: 'list', numId, runs: runs(b, { sz }),
        }));
      });
      continue;
    }
    if (tag === 'blockquote') { keluar.push(paragraf(isi, { font, line, sz })); continue; }
    if (tag === 'figure') {
      const gambar = o.gambar;
      const img = /<img[^>]*src="data:image\/(\w+);base64,([^"]+)"/i.exec(isi);
      // Dokumen live menaruh keterangan gambar DI ATAS gambar.
      const cap = (/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i.exec(isi) || [])[1];
      if (cap) {
        const t = teksPolos(cap);
        const teks = (gambar && gambar.petaHtml && gambar.petaHtml.get(t)) || (gambar && gambar.peta.get(t)) || t;
        keluar.push(captionXml(teks, { font, bidi: false }));
      }
      if (img && gambar) {
        const { buf, rId } = gambar.simpan(img[2], img[1]);
        const { cx, cy } = emuGambar(buf);
        keluar.push(gambarXml(rId, cx, cy, gambar.idBerikut(), 'figure'));
      }
      continue;
    }
    const lvl = tag.startsWith('h') ? Number(tag[1]) : 0;
    // Paragraf biasa (tag <p> atau teks lepas) HARUS gaya Normal, bukan Heading.
    if (!lvl) {
      const t = teksPolos(isi);
      // Sub-sub-bab yang disimpan sebagai paragraf ("3.5.2  Uji Validitas")
      // dipromosikan menjadi Heading3 persis seperti dokumen live.
      const m3 = t.match(/^(\d+)\.(\d+)\.(\d+)\s+(.+)$/);
      if (m3) {
        const bagian = t.split(/\s+/)[0];
        h3num = o.lampiran ? 'L' + bagian.split('.').slice(1).join('.') : bagian;
        keluar.push(headXml(`${h3num}  ${m3[4]}`, 'Heading3', { font, sz }));
        continue;
      }
      // Butir "a.  Judul" di bawah sub-sub-bab menjadi Heading4 bernomor.
      const ma = t.match(/^([a-z])\.\s+(.+)$/);
      if (ma && h3num) {
        const idx = ma[1].charCodeAt(0) - 96;
        keluar.push(headXml(`${h3num}.${idx}  ${ma[2]}`, 'Heading4', { font, sz }));
        continue;
      }
      const nomorHtml = o.gambar && o.gambar.petaHtml && o.gambar.petaHtml.get(t);
      const nomor = nomorHtml || (o.gambar && o.gambar.peta.get(t));
      if (nomor) { keluar.push(captionXml(nomor, { font })); continue; }
      keluar.push(paragraf(isi, { font, line, sz }));
      // Sisipkan gambar rumus statistik bila paragraf memuat kunci katalog
      // (setara "Unduh Word" live yang menyisipkan gambar rumus pada metode penelitian).
      if (o.gambar) {
        const rum = KATALOG_RUMUS.find((r) => t.includes(r.kunci));
        if (rum) {
          const g = o.gambar.simpan(rum.data, rum.tipe);
          const dim = emuGambar(g.buf);
          keluar.push(gambarXml(g.rId, dim.cx, dim.cy, o.gambar.idBerikut(), 'rumus'));
        }
      }
      continue;
    }
    const gaya = lvl <= 2 ? 'Heading1' : lvl === 3 ? 'Heading2' : lvl === 4 ? 'Heading3' : 'Heading4';
    if (lvl >= 3) h3num = null;
    keluar.push(headXml(teksPolos(isi), gaya, { font, sz }));
  }
  const ekor = String(html).slice(last).replace(/<[^>]+>/g, ' ').trim();
  if (ekor) keluar.push(paragraf(ekor, { font, line, sz }));
  return keluar.join('');
}

/* ---------------------- PERKIRAAN HALAMAN (daftar isi) ---------------------- */
function perkiraanHalaman(blokHtml, line, barisPerHalaman) {
  let baris = 0;
  const teks = String(blokHtml);
  const re = /<(p|h[2-6]|li|tr)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = re.exec(teks))) {
    const t = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!t) continue;
    baris += Math.max(1, Math.ceil(t.length / 78));
    baris += 0.35 * (line / 360);
  }
  return Math.max(1, Math.ceil(baris / barisPerHalaman));
}

/* ------------------- CAPTION (nomor Tabel/Gambar) ------------------- */
const teksPolos = (html = '') => String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
// Kalimat biasa yang kebetulan diawali "Tabel/Gambar berikut..." bukan caption.
const PROSA_CAPTION = /^(berikut|berisi|di|dibawah|di bawah|menunjukkan|menyajikan|ini|memuat|menyatakan|tersebut|memperlihatkan)\b/i;

// Menelusuri naskah: memberi nomor "Tabel <bab>.<n>" / "Gambar <bab>.<n>" dan
// mengumpulkan daftar tabel/gambar berikut halaman (diperkirakan dari sub-bab).
function analisisCaption(proyek = {}) {
  const peta = new Map(); // teks caption asli -> teks bernomor
  const petaHtml = new Map(); // teks caption asli -> teks bernomor (HTML, menjaga <em>/<strong>)
  const daftarTabel = [];
  const daftarGambar = [];
  const telaah = (bagian, label) => {
    let nT = 0;
    let nG = 0;
    for (const { konten, subjudul } of bagian) {
      const html = String(konten || '');
      const kejadian = [];
      for (const m of html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)) {
        const t = teksPolos(m[1]);
        const mm = t.match(/^(Tabel|Gambar)\s+(.+)$/i);
        if (!mm || PROSA_CAPTION.test(mm[2])) continue;
        kejadian.push({
          idx: m.index,
          jenis: mm[1][0].toUpperCase() + mm[1].slice(1).toLowerCase(),
          isi: mm[2],
          asli: t,
          isiHtml: bersihInline(m[1]).replace(/^\s*(Tabel|Gambar)\s+/i, ''),
        });
      }
      for (const m of html.matchAll(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi)) {
        const t = teksPolos(m[1]);
        const mm = t.match(/^(Gambar)\s+(.+)$/i);
        if (!mm) continue;
        kejadian.push({
          idx: m.index,
          jenis: 'Gambar',
          isi: mm[2],
          asli: t,
          isiHtml: bersihInline(m[1]).replace(/^\s*(Gambar)\s+/i, ''),
        });
      }
      kejadian.sort((a, b) => a.idx - b.idx);
      for (const k of kejadian) {
        const nomor = k.jenis === 'Tabel' ? `${label}.${++nT}` : `${label}.${++nG}`;
        const teks = `${k.jenis} ${nomor} ${k.isi}`;
        peta.set(k.asli, teks);
        petaHtml.set(k.asli, `${k.jenis} ${nomor} ${k.isiHtml}`);
        (k.jenis === 'Tabel' ? daftarTabel : daftarGambar).push({ teks, subjudul });
      }
    }
  };
  for (const b of proyek.bab || []) {
    telaah((b.sub || []).map((s) => ({ konten: s.konten, subjudul: s.judul })), String(b.nomor));
  }
  const lsub = proyek.lampiran?.sub || [];
  for (let i = 0; i < lsub.length; i += 1) {
    telaah([{ konten: lsub[i].konten, subjudul: lsub[i].judul }], `L${i + 1}`);
  }
  return { peta, petaHtml, daftarTabel, daftarGambar };
}

/* ------------------------------ GAMBAR ------------------------------ */
// Membaca dimensi PNG dari header IHDR agar gambar tidak gepeng di Word.
function ukuranGambar(buf) {
  try {
    if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
      return { w: buf.readUInt32BE(16) || 600, h: buf.readUInt32BE(20) || 400 };
    }
  } catch { /* abaikan */ }
  return { w: 640, h: 420 };
}

// EMU: 9525 per piksel (96 dpi). Batas lebar area teks ± 5,5 inci.
function emuGambar(buf) {
  const { w, h } = ukuranGambar(buf);
  let cx = Math.max(1, Math.round(w * 9525));
  let cy = Math.max(1, Math.round(h * 9525));
  const maksW = 5029200;
  const maksH = 6858000;
  if (cx > maksW) { cy = Math.round((cy * maksW) / cx); cx = maksW; }
  if (cy > maksH) { cx = Math.round((cx * maksH) / cy); cy = maksH; }
  return { cx, cy };
}

// Dua varian pPr gambar seperti live: gambar figure (after 0/before 120) dan
// gambar rumus statistik (after 120/before 120 + line 360).
function gambarXml(rId, cx, cy, id, jenis = 'figure') {
  const spasi = jenis === 'rumus'
    ? sp({ after: 120, before: 120, line: 360 })
    : sp({ after: 0, before: 120 });
  const X = 'http://schemas.openxmlformats.org/drawingml/2006/main';
  const P = 'http://schemas.openxmlformats.org/drawingml/2006/picture';
  return `<w:p><w:pPr>${spasi}<w:jc w:val="center"/></w:pPr>`
    + '<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0">'
    + `<wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent t="0" r="0" b="0" l="0"/>`
    + '<wp:docPr id="1" name="" descr="" title=""/><wp:cNvGraphicFramePr>'
    + `<a:graphicFrameLocks xmlns:a="${X}" noChangeAspect="1"/></wp:cNvGraphicFramePr>`
    + `<a:graphic xmlns:a="${X}"><a:graphicData uri="${P}">`
    + `<pic:pic xmlns:pic="${P}"><pic:nvPicPr><pic:cNvPr id="0" name="" descr=""/><pic:cNvPicPr>`
    + '<a:picLocks noChangeAspect="1" noChangeArrowheads="1"/></pic:cNvPicPr></pic:nvPicPr>'
    + `<pic:blipFill><a:blip r:embed="${rId}" cstate="none"/><a:srcRect/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>`
    + `<pic:spPr bwMode="auto"><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>`
    + '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic>'
    + '</wp:inline></w:drawing></w:r></w:p>';
}

/* ---------------------------- SECTPR ---------------------------- */
function sectPr({ footerId, mar: m, kertas: k, romawi: fmt = null, akhir = false }) {
  const isi = `<w:footerReference w:type="default" r:id="${footerId}"/>`
    + (fmt ? '<w:type w:val="nextPage"/>' : '')
    + `<w:pgSz w:w="${k.w}" w:h="${k.h}" w:orient="portrait"/>`
    + `<w:pgMar w:top="${m.top}" w:right="${m.right}" w:bottom="${m.bottom}" w:left="${m.left}" w:header="708" w:footer="708" w:gutter="0"/>`
    + (fmt ? `<w:pgNumType w:start="1" w:fmt="${fmt}"/>` : '<w:pgNumType/><w:vAlign w:val="both"/>')
    + '<w:docGrid w:linePitch="360"/>';
  return akhir ? `<w:sectPr>${isi}</w:sectPr>` : `<w:p><w:pPr><w:sectPr>${isi}</w:sectPr></w:pPr></w:p>`;
}

/* ---------------------------- DOKUMEN ---------------------------- */
export async function buildDocxNaskah(proyek = {}, { versi = 1, bersih = false } = {}) {
  const setelan = proyek.setelan || {};
  const font = String(setelan.font || 'Times New Roman 12').replace(/\s*\d+$/, '') || 'Times New Roman';
  const spasi = LEBIH(setelan.spasi);
  const line = Math.round(spasi * 240);
  const kertas = KERTAS[setelan.kertas] || KERTAS.A4;
  const mar = marginDari(setelan.margin);
  const lebarTeks = kertas.w - mar.left - mar.right;
  const barisPerHalaman = Math.max(18, Math.floor((kertas.h - mar.top - mar.bottom) / (line * 0.96)));
  const jenis = String(proyek.jenis || 'Skripsi').toUpperCase();
  const depan = proyek.depan?.halaman || [];
  const lampiran = proyek.lampiran?.sub || [];
  const referensi = proyek.referensi || [];
  // Daftar pustaka khusus DOCX (opsional): salinan persis struktur run dokumen
  // live (teks/italik/tautan). Bila ada, dipakai menggantikan referensi biasa
  // sehingga berkas Word identik tanpa mengubah halaman HTML.
  const referensiDocx = Array.isArray(proyek.referensiDocx) && proyek.referensiDocx.length ? proyek.referensiDocx : null;
  const jumlahRef = referensiDocx ? referensiDocx.length : referensi.length;
  // Peta nomor halaman daftar isi (opsional, agar identik dengan dokumen live).
  const petaHal = proyek.tocHalaman && typeof proyek.tocHalaman === 'object' ? proyek.tocHalaman : null;
  const halDari = (teks, cadangan) => (petaHal && petaHal[teks] != null ? String(petaHal[teks]) : cadangan);

  // Registri gambar (media) + relasi rId untuk lampiran/docx.
  // rId mengikuti dokumen live: 1 styles, 2 numbering, 5 settings, 7-9 footer,
  // 10+ gambar.
  const media = [];
  const relsGambar = [];
  let rIdBerikut = 10;
  let idGambar = 0;
  const daftarNomor = [];
  const nomorBaru = () => {
    const numId = daftarNomor.length + 2; // numId 2, 3, … seperti live (1 = bullet, tak dipakai)
    daftarNomor.push(numId);
    return numId;
  };
  const gambar = {
    peta: new Map(),
    simpan(b64, tipe) {
      const jpg = /jpe?g/i.test(tipe || '');
      const nama = `media/image${media.length + 1}.${jpg ? 'jpg' : 'png'}`;
      const buf = Buffer.from(b64, 'base64');
      media.push({ nama, buf });
      const rId = `rId${rIdBerikut++}`;
      relsGambar.push({ rId, target: nama, tipe: jpg ? 'image/jpeg' : 'image/png' });
      return { buf, rId };
    },
    idBerikut() { idGambar += 1; return idGambar; },
  };
  const { peta, petaHtml, daftarTabel, daftarGambar } = analisisCaption(proyek);
  gambar.peta = peta;
  gambar.petaHtml = petaHtml;

  // Registri tautan (hyperlink) untuk daftar pustaka.
  const relsTaut = [];
  const daftarTaut = (url) => {
    let i = relsTaut.indexOf(url);
    if (i < 0) { relsTaut.push(url); i = relsTaut.length - 1; }
    return `rIdTaut${i + 1}`;
  };

  // Satu "run" daftar pustaka: teks biasa, miring, dan/atau tautan (hyperlink).
  // Live tidak menuliskan elemen <w:b> pada run daftar pustaka.
  const refRun = (r) => {
    const rpr = `<w:rPr>${r.link ? '<w:rStyle w:val="Hyperlink"/>' : ''}${RF(font)}`
      + `${r.i ? '<w:i/><w:iCs/>' : ''}<w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>`;
    const isi = `<w:r>${rpr}${T(r.t)}</w:r>`;
    return r.link ? `<w:hyperlink r:id="${daftarTaut(r.link)}" w:history="1">${isi}</w:hyperlink>` : isi;
  };
  const refPara = (item) => `<w:p><w:pPr><w:spacing w:after="0" w:before="0" w:line="${line}"/>`
    + '<w:ind w:left="720" w:hanging="720"/><w:jc w:val="both"/></w:pPr>'
    + `${(item.runs || []).map(refRun).join('')}</w:p>`;

  const body = [];

  /* ---- 1. Halaman judul (section tersendiri, rata tengah vertikal) ---- */
  body.push(coverXml(proyek, { font, jenis }));
  body.push(sectPr({ footerId: 'rId7', mar, kertas }));

  /* ---- 2. Halaman depan (kata pengantar … abstract) ---- */
  depan.forEach((h, i) => {
    body.push(headXml(String(h.judul || '').toUpperCase(), 'Heading1', {
      font, pageBreakBefore: i > 0,
    }));
    body.push(blokXml(h.konten || '', { font, line, gambar, nomor: nomorBaru }));
    const ekor = ttdEkor(h.judul, proyek, { font });
    if (ekor) body.push(ekor);
  });
  const halamanDepan = Math.max(1, depan.reduce((a, h) => a + perkiraanHalaman(h.konten, line, barisPerHalaman), 0) + depan.length);

  /* ---- Perkiraan halaman isi untuk daftar isi ---- */
  const struktur = [];
  (proyek.bab || []).forEach((b) => {
    const judulBab = `BAB ${romawi(b.nomor)} ${String(b.judul || '')}`;
    struktur.push({ level: 1, judul: judulBab, toc: judulBab, isi: '' });
    (b.sub || []).forEach((s) => struktur.push({ level: 2, judul: judulSub(s.judul), toc: String(s.judul || ''), isi: s.konten || '' }));
  });
  if (jumlahRef) struktur.push({ level: 1, judul: 'DAFTAR PUSTAKA', toc: 'DAFTAR PUSTAKA', isi: '' });
  if (lampiran.length) {
    struktur.push({ level: 1, judul: 'LAMPIRAN', toc: 'LAMPIRAN', isi: '' });
    lampiran.forEach((s) => {
      const j = String(s.judul || '');
      const ml = j.match(/^6\.(\d+)\s+(.+)$/);
      const toc = ml ? `Lampiran ${ml[1]} ${ml[2]}` : j;
      struktur.push({ level: 2, judul: ml ? `Lampiran ${ml[1]}  ${ml[2]}` : judulSub(j), toc, isi: s.konten || '' });
    });
  }
  let halaman = 1;
  const entriIsi = struktur.map((s) => {
    s.halaman = halaman;
    if (s.level === 1) halaman += 1;
    else halaman += perkiraanHalaman(s.isi || s.judul, line, barisPerHalaman);
    return s;
  });

  // Peta halaman sub-bab (untuk daftar gambar/tabel).
  const halamanSub = new Map();
  entriIsi.forEach((s) => { if (s.level === 2 && !halamanSub.has(s.judul)) halamanSub.set(s.judul, s.halaman + halamanDepan); });

  // Daftar isi = halaman depan + daftar pendukung + seluruh isi naskah.
  const entri = [
    ...depan.map((h, i) => ({ gaya: 'TOC1', teks: String(h.judul || '').toUpperCase(), hal: halDari(String(h.judul || '').toUpperCase(), i + 1) })),
    { gaya: 'TOC1', teks: 'DAFTAR ISI', hal: halDari('DAFTAR ISI', halamanDepan + 1) },
    ...(daftarGambar.length ? [{ gaya: 'TOC1', teks: 'DAFTAR GAMBAR', hal: halDari('DAFTAR GAMBAR', halamanDepan + 2) }] : []),
    ...(daftarTabel.length ? [{ gaya: 'TOC1', teks: 'DAFTAR TABEL', hal: halDari('DAFTAR TABEL', halamanDepan + 3) }] : []),
    ...entriIsi.map((s) => ({ gaya: s.level === 1 ? 'TOC1' : 'TOC2', teks: s.toc, hal: halDari(s.toc, s.halaman + halamanDepan) })),
  ];

  // Field TOC terpisah tiap bagian (daftar isi, gambar, tabel) seperti dokumen live.
  const tocRun = (isi) => `<w:r><w:rPr><w:noProof/></w:rPr>${isi}</w:r>`;
  const fldBegin = (instr) => `<w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/><w:instrText xml:space="preserve">${esc(instr)}</w:instrText><w:fldChar w:fldCharType="separate"/></w:r>`;
  const pprToc = (gaya) => `<w:pPr><w:pStyle w:val="${gaya}"/><w:tabs><w:tab w:val="right" w:leader="dot" w:pos="${lebarTeks}"/></w:tabs></w:pPr>`;
  const tulisToc = (judul, instr, daftar) => {
    if (!daftar.length) return;
    body.push(headXml(judul, 'Heading1', { font, pageBreakBefore: true }));
    daftar.forEach((e, i) => {
      const awal = i === 0 ? fldBegin(instr) : '';
      body.push(`<w:p>${pprToc(e.gaya)}${awal}${tocRun(T(e.teks))}${tocRun('<w:tab/>')}${tocRun(T(e.hal, false))}</w:p>`);
    });
    body.push('<w:p><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>');
  };

  tulisToc('DAFTAR ISI', 'TOC \\h \\o "1-2"', entri);
  tulisToc('DAFTAR GAMBAR', 'TOC \\c "Gambar" \\h', daftarGambar.map((x) => ({ gaya: 'TableofFigures', teks: x.teks, hal: halDari(x.teks, halamanSub.get(x.subjudul) || halamanDepan + 1) })));
  tulisToc('DAFTAR TABEL', 'TOC \\c "Tabel" \\h', daftarTabel.map((x) => ({ gaya: 'TableofFigures', teks: x.teks, hal: halDari(x.teks, halamanSub.get(x.subjudul) || halamanDepan + 1) })));

  body.push(sectPr({ footerId: 'rId8', mar, kertas, romawi: 'lowerRoman' }));

  /* ---- 3. Isi naskah ---- */
  (proyek.bab || []).forEach((b) => {
    body.push(headXml(`BAB ${romawi(b.nomor)}<br/>${String(b.judul || '')}`, 'Heading1', { font, pageBreakBefore: true }));
    (b.sub || []).forEach((s, i) => {
      body.push(headXml(judulSub(s.judul), 'Heading2', { font, before: i === 0 ? 0 : 300 }));
      body.push(s.konten ? blokXml(s.konten, { font, line, gambar, nomor: nomorBaru }) : paragraf('(belum digenerate)', { font, line }));
    });
  });

  /* ---- 4. Daftar Pustaka ---- */
  if (jumlahRef) {
    body.push(headXml('DAFTAR PUSTAKA', 'Heading1', { font, pageBreakBefore: true }));
    if (referensiDocx) {
      referensiDocx.forEach((item) => body.push(refPara(item)));
    } else {
      referensi.forEach((r) => {
        const teks = r.teks || [r.penulis, r.tahun ? `(${r.tahun}).` : '', r.judul ? `${r.judul}.` : '', r.sumber ? `${r.sumber}.` : '', r.doi || ''].filter(Boolean).join(' ');
        body.push(paragraf(teks, { font, line, mode: 'ref' }));
      });
    }
  }

  /* ---- 5. Lampiran ---- */
  if (lampiran.length) {
    body.push(headXml('LAMPIRAN', 'Heading1', { font, pageBreakBefore: true }));
    lampiran.forEach((s, i) => {
      const j = String(s.judul || '');
      const ml = j.match(/^6\.(\d+)\s+(.+)$/);
      const judulLampiran = ml ? `Lampiran ${ml[1]}  ${ml[2]}` : j.replace(/^(\d+(?:\.\d+)*)\s+/, '$1  ');
      body.push(headXml(judulLampiran, 'Heading2', { font, before: i === 0 ? 0 : 300 }));
      body.push(blokXml(s.konten || '', { font, line, gambar, lampiran: true, nomor: nomorBaru }));
    });
  }

  body.push(sectPr({ footerId: 'rId9', mar, kertas, romawi: 'decimal', akhir: true }));

  /* ---- Paket OOXML ---- */
  const zip = new JSZip();
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpg" ContentType="image/jpeg"/><Default Extension="jpeg" ContentType="image/jpeg"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>
<Override PartName="/word/settings.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml"/>
<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
<Override PartName="/word/footer2.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
<Override PartName="/word/footer3.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>
<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
<Override PartName="/docProps/custom.xml" ContentType="application/vnd.openxmlformats-officedocument.custom-properties+xml"/></Types>`);

  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/><Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties" Target="docProps/custom.xml"/></Relationships>`);

  // Live menandai DOCX dengan properti khusus "MantraProjectId" = id proyek.
  // Add-in Mantra Word membacanya untuk tahu dokumen ini milik proyek mana.
  zip.file('docProps/custom.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/custom-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="2" name="MantraProjectId"><vt:lpwstr>${esc(String(proyek.id || ''))}</vt:lpwstr></property></Properties>`);

  zip.file('docProps/core.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(proyek.judul || '')}</dc:title><dc:creator>${esc(proyek.nama || '')}</dc:creator><cp:lastModifiedBy>Mantra Riset</cp:lastModifiedBy><cp:revision>${Number(versi) || 1}</cp:revision></cp:coreProperties>`);
  zip.file('docProps/app.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Mantra Riset</Application></Properties>`);

  const relsGambarXml = relsGambar.map((g) => `<Relationship Id="${g.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="${g.target}"/>`).join('');
  const relsTautXml = relsTaut.map((u, i) => `<Relationship Id="rIdTaut${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="${esc(u)}" TargetMode="External"/>`).join('');
  zip.file('word/_rels/document.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>
<Relationship Id="rId5" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings" Target="settings.xml"/>
<Relationship Id="rId7" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>
<Relationship Id="rId8" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer2.xml"/>
<Relationship Id="rId9" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer3.xml"/>
${relsGambarXml}${relsTautXml}</Relationships>`);

  // Definisi penomoran daftar. Live selalu memakai format desimal "%1." dengan
  // satu numId per daftar (agar tiap daftar dimulai lagi dari 1.).
  // Live juga mendeklarasikan abstractNum 1 + num 1: daftar berpoin 9 tingkat
  // (● ○ ■ berulang, inden 720..6480, hanging 360). Tidak dipakai paragraf mana
  // pun, tetapi ikut ditulis agar numbering.xml sama dengan dokumen live.
  const BULET = ['\u25CF', '\u25CB', '\u25A0', '\u25CF', '\u25CB', '\u25A0', '\u25CF', '\u25CF', '\u25CF'];
  const buletAbs = `<w:abstractNum w:abstractNumId="1" w15:restartNumberingAfterBreak="0"><w:multiLevelType w:val="hybridMultilevel"/>`
    + BULET.map((t, i) => `<w:lvl w:ilvl="${i}" w15:tentative="1"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="${t}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${720 * (i + 1)}" w:hanging="360"/></w:pPr></w:lvl>`).join('')
    + '</w:abstractNum>';
  const absXml = buletAbs + daftarNomor.map((id) => `<w:abstractNum w:abstractNumId="${id}" w15:restartNumberingAfterBreak="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0" w15:tentative="1"><w:start w:val="1"/><w:numFmt w:val="decimal"/><w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="680" w:hanging="340"/></w:pPr></w:lvl></w:abstractNum>`).join('');
  const numXml = `<w:num w:numId="1"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`
    + daftarNomor.map((id) => `<w:num w:numId="${id}"><w:abstractNumId w:val="${id}"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('');
  zip.file('word/numbering.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:numbering mc:Ignorable="w14 w15" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml">${absXml}${numXml}</w:numbering>`);

  for (const m of media) zip.file(`word/${m.nama}`, m.buf);

  zip.file('word/settings.xml', settingsXml());
  zip.file('word/styles.xml', stylesXml(font));

  // Footer live: footer1 kosong; footer2/3 memuat nomor halaman (satu run field
  // PAGE) plus disclaimer AI ukuran 6 pt miring abu-abu.
  const rprNomor = `<w:rPr>${RF(font)}<w:sz w:val="24"/><w:szCs w:val="24"/></w:rPr>`;
  const rprDisc = `<w:rPr>${RF(font)}<w:i/><w:iCs/><w:color w:val="999999"/><w:sz w:val="12"/><w:szCs w:val="12"/></w:rPr>`;
  const footerNomor = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr mc:Ignorable="w14 w15 wp14" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w10="urn:schemas-microsoft-com:office:word" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r>${rprNomor}<w:fldChar w:fldCharType="begin"/><w:instrText xml:space="preserve">PAGE</w:instrText><w:fldChar w:fldCharType="separate"/><w:fldChar w:fldCharType="end"/></w:r></w:p><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r>${rprDisc}<w:t xml:space="preserve">Draft dihasilkan dengan bantuan AI — wajib diverifikasi, dikritisi, dan direvisi oleh penulis. Tanggung jawab akademik &amp; orisinalitas ada pada penulis (Permendiknas No. 17/2010).</w:t></w:r></w:p></w:ftr>`;
  const footerKosong = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:ftr mc:Ignorable="w14 w15 wp14" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w10="urn:schemas-microsoft-com:office:word" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><w:p><w:r><w:t xml:space="preserve"></w:t></w:r></w:p></w:ftr>`;
  zip.file('word/footer1.xml', footerKosong);
  zip.file('word/footer2.xml', footerNomor);
  zip.file('word/footer3.xml', footerNomor);

  zip.file('word/document.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document mc:Ignorable="w14 w15 wp14" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:wp14="http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:w10="urn:schemas-microsoft-com:office:word" xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:w14="http://schemas.microsoft.com/office/word/2010/wordml" xmlns:w15="http://schemas.microsoft.com/office/word/2012/wordml" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" xmlns:wpi="http://schemas.microsoft.com/office/word/2010/wordprocessingInk" xmlns:wne="http://schemas.microsoft.com/office/word/2006/wordml" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape"><w:body>${body.join('')}</w:body></w:document>`);

  const buf = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  return { buf, ringkas: { depan: depan.length, bab: (proyek.bab || []).length, lampiran: lampiran.length, referensi: jumlahRef, tabel: (String(JSON.stringify(proyek)).match(/<table/gi) || []).length, bersih } };
}
