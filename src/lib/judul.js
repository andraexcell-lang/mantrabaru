// Pemeriksa Judul — meniru panel "PEMERIKSA JUDUL" pada wizard mantrariset.com.
// Membaca variabel dari judul: X1..Xn (variabel bebas), Y (terikat), Z (mediasi),
// menghitung jumlah kata, dan memeriksa huruf kapital (PUEBI).

const KATA_KERJA_AWAL = /^(pengaruh|analisis|penerapan|implementasi|evaluasi|hubungan|peran|dampak|strategi|pengembangan|efektivitas|pengaruh dari|kajian)\s+/i;
const PREPOSISI = /\b(di|pada|dalam|terhadap|melalui|untuk|bagi|dari|ke)\b/i;

function rapikan(s = '') {
  return String(s)
    .replace(/[.,;:]+$/g, '')
    .replace(/^(dan|serta|dengan)\s+/i, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Buang frasa lokasi di akhir (" di Sekretariat Daerah Kabupaten Pali")
function buangLokasi(s = '') {
  return rapikan(String(s).replace(/\s+di\s+[^,]+$/i, ''));
}

export function analisisJudul(judul = '') {
  const j = String(judul || '').replace(/\s+/g, ' ').trim();
  const jumlahKata = j.split(' ').filter(Boolean).length;
  const t = j.toLowerCase();

  const adaMediasi = /\b(melalui|mediasi|memediasi|dengan mediasi|sebagai variabel mediasi|sebagai mediator)\b/i.test(t);
  const adaModerasi = /\b(memoderasi|moderasi|dimoderasi|sebagai variabel moderasi|sebagai moderator)\b/i.test(t);

  let inti = j;
  let mediasi = '';
  let moderasi = '';

  if (adaMediasi) {
    const m = j.match(/\bmelalui\s+(.+)$/i);
    if (m) { mediasi = buangLokasi(m[1]); inti = j.slice(0, m.index); }
  }
  if (adaModerasi) {
    const m = inti.match(/\b(?:dimoderasi oleh|dengan moderasi|memoderasi)\s+(.+)$/i);
    if (m) { moderasi = buangLokasi(m[1]); inti = inti.slice(0, m.index); }
  }

  let terikat = '';
  const mTerhadap = inti.match(/\bterhadap\s+(.+)$/i);
  let kiri = inti;
  if (mTerhadap) { terikat = rapikan(mTerhadap[1]); kiri = inti.slice(0, mTerhadap.index); }

  kiri = kiri.replace(KATA_KERJA_AWAL, '').trim();
  const bebas = kiri
    .split(/\s+dan\s+|\s+serta\s+|,|&|\+|\bdengan\b/i)
    .map(buangLokasi)
    .filter((s) => s && s.length > 1);

  const variabel = [];
  bebas.forEach((b, i) => variabel.push({ kode: `X${i + 1}`, nama: b, peran: 'bebas' }));
  if (terikat) variabel.push({ kode: 'Y', nama: terikat, peran: 'terikat' });
  if (mediasi) variabel.push({ kode: 'Z', nama: mediasi, peran: 'mediasi', catatan: 'mediasi' });
  if (moderasi) variabel.push({ kode: 'W', nama: moderasi, peran: 'moderasi', catatan: 'moderasi' });

  const bagian = [];
  if (bebas.length) bagian.push(`${bebas.length} variabel bebas`);
  if (terikat) bagian.push('1 terikat');
  if (mediasi) bagian.push('1 mediasi');
  const ringkas = bagian.length ? bagian.join(', ') : 'Variabel belum terdeteksi';

  const puebi = cekPuebi(j);
  const kataKunciTerapan = /terhadap|pada|di\b/i.test(j);

  return {
    judul: j,
    jumlahKata,
    bebas, terikat, mediasi, moderasi,
    variabel,
    ringkas,
    puebi,
    siap: jumlahKata >= 6 && !!(bebas.length || terikat),
    catatanTerapan: kataKunciTerapan ? 'Judul menyebut objek/lokus penelitian.' : 'Sebutkan objek/lokus penelitian (… terhadap … di …).',
  };
}

function cekPuebi(j = '') {
  const huruf = j.replace(/[^A-Za-z]/g, '');
  if (!huruf) return { ok: false, pesan: 'Judul belum berisi huruf.' };
  const upper = (huruf.match(/[A-Z]/g) || []).length;
  const semuaKapital = upper / huruf.length > 0.9;
  if (semuaKapital) return { ok: true, pesan: 'Penulisan huruf kapital judul sudah sesuai PUEBI.' };
  // Cek apakah ada kata tugas yang salah dikapital di tengah judul
  const salah = j.split(' ').slice(1).filter((w) => /^(Dan|Terhadap|Pada|Di|Dalam|Untuk|Bagi|Dari|Ke|Melalui|Yang|Serta|Atau)$/.test(w));
  if (salah.length) return { ok: false, pesan: `Perhatikan kata tugas yang ditulis kapital: ${salah.join(', ')}.` };
  return { ok: true, pesan: 'Penulisan huruf kapital judul sudah sesuai PUEBI.' };
}
