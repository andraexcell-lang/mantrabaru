'use client';
// ---------------------------------------------------------------------------
// Tiruan pita (ribbon) + bilah status ONLYOFFICE Document Editor (tema
// classic-light) — dipakai halaman Mode Word replika agar tampilannya setara
// dengan editor yang dipakai mantrariset.com (docs.mantrariset.com).
// Tata letak & label disusun dari tangkapan layar live:
//   tab: File · Halaman Depan · Sisipkan · Gambar · Layout · Referensi ·
//        Kolaborasi · Proteksi · Lihat … (kanan: "Penyuntingan ▾")
//   status: "Halaman X dari N" · Cacah kata · English - United States · Perbesar 100% +
// ---------------------------------------------------------------------------

const TABS = ['File', 'Halaman Depan', 'Sisipkan', 'Gambar', 'Layout', 'Referensi', 'Kolaborasi', 'Proteksi', 'Lihat'];

function G({ d, fill = 'none' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill={fill} stroke={fill === 'none' ? 'currentColor' : 'none'} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );
}

const IK = {
  paste: <><path d="M9 3h6v3H9z" /><path d="M8 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2" /></>,
  cut: <><circle cx="6" cy="6" r="2.4" /><circle cx="6" cy="18" r="2.4" /><path d="M8 8l12 8M8 16L20 8" /></>,
  copy: <><rect x="9" y="9" width="11" height="11" rx="1.5" /><path d="M5 15V5a1 1 0 0 1 1-1h9" /></>,
  brush: <><path d="M4 20s2-1 3-3l7-7 3 3-7 7c-2 1-3 3-3 3z" /><path d="M14 6l4 4" /></>,
  bold: <path d="M7 4h6a3.5 3.5 0 0 1 0 7H7zM7 11h7a3.5 3.5 0 0 1 0 7H7z" />,
  italic: <><path d="M11 4h6M7 20h6M14 4L10 20" /></>,
  under: <><path d="M7 4v7a5 5 0 0 0 10 0V4" /><path d="M5 20h14" /></>,
  strike: <><path d="M5 12h14" /><path d="M8 7a4 3 0 0 1 8 0M16 17a4 3 0 0 1-8 0" /></>,
  subs: <><path d="M4 5 11 15M11 5 4 15" /><path d="M16 18h5" /></>,
  sups: <><path d="M4 9 11 19M11 9 4 19" /><path d="M16 5h5" /></>,
  color: <><path d="M5 20h14" /><path d="M7 16 12 4l5 12" /><path d="M9 12h6" /></>,
  highlight: <><path d="M4 19h6M8 15l7-7 3 3-7 7z" /><path d="M15 5l4 4" /></>,
  bullets: <><circle cx="5" cy="7" r="1.3" /><circle cx="5" cy="12" r="1.3" /><circle cx="5" cy="17" r="1.3" /><path d="M10 7h9M10 12h9M10 17h9" /></>,
  numbers: <><path d="M10 7h9M10 12h9M10 17h9" /><path d="M4 5v4M3.5 9H5M3.5 13.5h2v1l-2 1.2h2" /></>,
  multi: <><path d="M10 7h9M10 12h9M10 17h9" /><circle cx="4.5" cy="7" r="1" /><circle cx="6.5" cy="12" r="1" /><circle cx="4.5" cy="17" r="1" /></>,
  idown: <><path d="M12 4v10M8 10l4 4 4-4" /><path d="M5 20h14" /></>,
  iup: <><path d="M12 4v10M8 8l4-4 4 4" /><path d="M5 20h14" /></>,
  alignL: <><path d="M4 6h16M4 10h10M4 14h16M4 18h10" /></>,
  alignC: <><path d="M4 6h16M7 10h10M4 14h16M7 18h10" /></>,
  alignR: <><path d="M4 6h16M10 10h10M4 14h16M10 18h10" /></>,
  alignJ: <><path d="M4 6h16M4 10h16M4 14h16M4 18h16" /></>,
  linespace: <><path d="M4 6h16M4 12h16M4 18h16" /><path d="M2 5v14" /><path d="M2 5l-1 2M2 5l1 2M2 19l-1-2M2 19l1-2" /></>,
  shading: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 16h16" /></>,
  borders: <><rect x="4" y="5" width="16" height="14" rx="1" /><path d="M4 9h16M4 15h16" /></>,
  find: <><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></>,
  replace: <><path d="M4 7h11l-2-2M4 7l2 2" /><path d="M20 17H9l2 2M20 17l-2-2" /></>,
  select: <><path d="M4 4h4M16 4h4M4 20h4M16 20h4M4 8v8M20 8v8" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></>,
  caret: <path d="m6 9 6 6 6-6" fill="currentColor" stroke="none" />,
  zoomout: <><circle cx="11" cy="11" r="6" /><path d="M8.5 11h5M20 20l-3.5-3.5" /></>,
  zoomin: <><circle cx="11" cy="11" r="6" /><path d="M8.5 11h5M11 8.5v5M20 20l-3.5-3.5" /></>,
  wordcount: <><path d="M4 7h16M4 12h16M4 17h10" /></>,
};

// Live ONLYOFFICE menata baris alat sebagai panel 52px berisi "elset" 20px di DUA baris
// (y41-61 & y69-89) + tombol "split" 32x20. Geometri di bawah meniru itu.
function Slot({ ik, title, w = 20 }) {
  return (
    <button type="button" title={title} aria-label={title} style={{ width: w, height: 20 }} className="flex shrink-0 items-center justify-center rounded text-[#444] hover:bg-[#e2e2e2]">
      <G d={IK[ik]} />
    </button>
  );
}
function Split({ ik, title }) {
  return (
    <button type="button" title={title} aria-label={title} className="flex h-[20px] w-[32px] shrink-0 items-center justify-center rounded text-[#444] hover:bg-[#e2e2e2]">
      <G d={IK[ik]} />
      <svg viewBox="0 0 24 24" className="h-[9px] w-[9px] text-[#888]" fill="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
  );
}
const Baris = ({ children }) => <div className="flex h-[20px] items-center">{children}</div>;
const Grup = ({ children }) => <div className="flex h-[52px] flex-col justify-center pl-[10px]">{children}</div>;
const Sep = () => <span className="h-[52px] w-px shrink-0 bg-[#e0e0e0]" />;
function Combo({ label, w = 97 }) {
  return (
    <span style={{ width: w }} className="mr-[2px] flex h-[22px] shrink-0 items-center justify-between rounded border border-[#c9c9c9] bg-white px-1.5 text-[11px] text-[#333]">
      <span className="truncate">{label}</span>
      <G d={IK.caret} />
    </span>
  );
}

export function RibbonOnlyoffice({ aktif = 'Halaman Depan' }) {
  return (
    <div className="shrink-0 select-none bg-[#f1f1f1]">
      {/* baris tab */}
      <div className="flex h-[32px] items-stretch">
        <span className="flex w-[122px] shrink-0 items-center pl-2 pr-2.5 text-[12px] font-bold tracking-tight text-[#7f7f7f]">ONLYOFFICE</span>
        {TABS.map((t) => {
          const on = t === aktif;
          return (
            <button key={t} type="button" className={`relative px-2.5 text-[12.5px] ${on ? 'font-semibold text-[#333]' : t === 'File' ? 'font-semibold text-[#446995] hover:bg-white/60' : 'text-[#555] hover:bg-white/60'}`}>
              {t}
              {on ? <span className="absolute inset-x-[7px] bottom-[4px] h-[2px] bg-[#446995]" /> : null}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-2 pr-2 text-[12px] text-[#555]">
          <span className="flex items-center gap-1">Penyuntingan <G d={IK.caret} /></span>
          <G d={IK.search} />
          <G d={IK.gear} />
        </div>
      </div>

      {/* baris alat: dua baris elset 20px per grup, seperti .box-controls live */}
      <div className="flex h-[66px] items-center gap-0 bg-[#f1f1f1]">
        {/* panel static (klip) */}
        <Grup>
          <Baris><Slot ik="paste" title="Tempel" /></Baris>
          <Baris><Slot ik="brush" title="Kuas format" /></Baris>
        </Grup>
        <Sep />
        <Grup>
          <Baris><Split ik="cut" title="Potong" /><Slot ik="copy" title="Salin" /></Baris>
          <Baris><Split ik="copy" title="Salin" /><Slot ik="cut" title="Potong" /></Baris>
        </Grup>
        <Grup>
          <Baris><Slot ik="brush" title="Kuas format" /></Baris>
          <Baris><Slot ik="brush" title="Kuas format" /></Baris>
        </Grup>
        <Sep />

        {/* panel aktif: font & atribut teks */}
        <Grup>
          <Baris>
            <Combo label="Times New Roman" w={97} />
            <Combo label="12" w={45} />
            <Slot ik="color" title="Warna font" />
            <Slot ik="highlight" title="Sorot" />
            <Split ik="color" title="Warna font" />
          </Baris>
          <Baris>
            <Slot ik="bold" title="Tebal" />
            <Slot ik="italic" title="Miring" />
            <Slot ik="under" title="Garis bawah" />
            <Slot ik="strike" title="Coret" />
            <Slot ik="subs" title="Subskrip" />
            <Slot ik="sups" title="Superskrip" />
            <Split ik="linespace" title="Spasi Antar Baris" />
            <Split ik="shading" title="Peneduh" />
            <Slot ik="borders" title="Batas" />
          </Baris>
        </Grup>
        <Sep />

        {/* panel aktif: paragraf (dua baris tombol split) */}
        <Grup>
          <Baris>
            <Split ik="bullets" title="Poin" />
            <Split ik="numbers" title="Penomoran" />
            <Split ik="multi" title="Daftar bertingkat" />
            <Split ik="idown" title="Kurangi indentasi" />
            <Split ik="iup" title="Tambah indentasi" />
            <Split ik="alignL" title="Rata kiri" />
            <Split ik="linespace" title="Spasi Antar Baris" />
          </Baris>
          <Baris>
            <Split ik="alignC" title="Rata tengah" />
            <Split ik="alignR" title="Rata kanan" />
            <Split ik="alignJ" title="Rata kanan-kiri" />
            <Split ik="shading" title="Peneduh" />
            <Split ik="borders" title="Batas" />
            <Split ik="find" title="Temukan" />
            <Split ik="select" title="Pilih" />
          </Baris>
        </Grup>

        {/* panel aktif: galeri gaya (combo-dataview 46px + tombol 30px) */}
        <div className="relative flex h-[52px] items-center pl-[10px]">
          <div style={{ width: 691, height: 46 }} className="flex shrink-0 items-center gap-1 overflow-hidden rounded border border-[#e0e0e0] bg-white px-2 text-[11px] text-[#333]">
            {['Normal', 'Tanpa Spasi', 'Judul 1', 'Heading 1', 'Judul'].map((g) => (
              <span key={g} style={{ width: 96 }} className="flex h-[38px] items-center justify-center truncate rounded border border-[#e0e0e0] px-1 text-center leading-tight">{g}</span>
            ))}
          </div>
          <button type="button" title="Gaya lain" style={{ width: 30, height: 46 }} className="absolute right-0 top-[3px] flex items-center justify-center rounded border border-[#e0e0e0] bg-white text-[#444] hover:bg-[#e2e2e2]"><G d={IK.gear} /></button>
        </div>

        {/* panel kanan-tengah */}
        <Grup>
          <Baris><Slot ik="search" title="Cari" /></Baris>
          <Baris><Slot ik="gear" title="Pengaturan" /></Baris>
        </Grup>
      </div>
    </div>
  );
}

export function BarStatusOnlyoffice({ halaman = 1, total = 1, kata = 0, zoom = 100, onZoom, simpan = 'Tersimpan' }) {
  return (
    <div className="flex h-[25px] shrink-0 items-center gap-3 border-t border-[#cbcbcb] bg-[#f1f1f1] px-3 text-[11px] text-[#444]">
      <span className="tabular-nums" title="Halaman aktif dari total halaman">Halaman {halaman} dari {total}</span>
      <span className="h-3.5 w-px bg-[#d0d0d0]" />
      <span className="flex items-center gap-1"><G d={IK.wordcount} /> Cacah kata <span className="tabular-nums">{kata.toLocaleString('id-ID')}</span></span>
      <span className="ml-auto">English - United States <span className="text-[#888]">▾</span></span>
      <span className="flex items-center gap-1">
        <button type="button" onClick={() => onZoom && onZoom(-10)} className="rounded px-1 hover:bg-[#e2e2e2]" title="Perkecil">−</button>
        <span className="tabular-nums" title={simpan}>Perbesar {zoom}%</span>
        <button type="button" onClick={() => onZoom && onZoom(10)} className="rounded px-1 hover:bg-[#e2e2e2]" title="Perbesar">+</button>
      </span>
    </div>
  );
}
