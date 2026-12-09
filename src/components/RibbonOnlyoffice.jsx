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

function TB({ ik, title, besar = false }) {
  return (
    <button type="button" title={title} aria-label={title} className={`flex items-center justify-center rounded text-[#444] hover:bg-[#e2e2e2] ${besar ? 'h-[46px] w-7' : 'h-[22px] w-[22px]'}`}>
      <G d={IK[ik]} />
    </button>
  );
}
function Grup({ children }) {
  return <div className="flex items-center gap-0.5 border-r border-[#e0e0e0] px-1.5">{children}</div>;
}
function Drop({ label, lebar = 'w-[116px]' }) {
  return (
    <span className={`flex h-[22px] ${lebar} items-center justify-between rounded border border-[#c9c9c9] bg-white px-1.5 text-[11px] text-[#333]`}>
      <span className="truncate">{label}</span>
      <G d={IK.caret} />
    </span>
  );
}

export function RibbonOnlyoffice({ aktif = 'Halaman Depan' }) {
  return (
    <div className="shrink-0 select-none border-b border-[#d5d5d5] bg-[#f1f1f1]">
      {/* baris tab */}
      <div className="flex h-[30px] items-stretch">
        <span className="flex w-8 items-center justify-center">
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[3px] bg-[#446995] text-[11px] font-bold text-white">O</span>
        </span>
        {TABS.map((t) => {
          const on = t === aktif;
          return (
            <button key={t} type="button" className={`relative px-3 text-[12.5px] ${on ? 'bg-white font-semibold text-[#333]' : t === 'File' ? 'font-semibold text-[#446995] hover:bg-white/60' : 'text-[#555] hover:bg-white/60'}`}>
              {t}
              {on ? <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#446995]" /> : null}
            </button>
          );
        })}
        <div className="ml-auto flex items-center gap-2 pr-2 text-[12px] text-[#555]">
          <span className="flex items-center gap-1">Penyuntingan <G d={IK.caret} /></span>
          <G d={IK.search} />
          <G d={IK.gear} />
        </div>
      </div>

      {/* baris alat */}
      <div className="flex h-[60px] items-center gap-0 bg-white px-1">
        <Grup>
          <TB ik="paste" title="Tempel" besar />
          <div className="flex flex-col">
            <TB ik="cut" title="Potong" />
            <TB ik="copy" title="Salin" />
          </div>
          <TB ik="brush" title="Kuas format" />
        </Grup>

        <Grup>
          <div className="flex flex-col gap-0.5">
            <Drop label="Times New Roman" />
            <Drop label="12" lebar="w-[56px]" />
          </div>
          <div className="flex flex-col">
            <TB ik="sups" title="Naikkan ukuran font" />
            <TB ik="subs" title="Turunkan ukuran font" />
          </div>
          <TB ik="bold" title="Tebal" />
          <TB ik="italic" title="Miring" />
          <TB ik="under" title="Garis bawah" />
          <TB ik="strike" title="Coret" />
          <TB ik="subs" title="Subskrip" />
          <TB ik="sups" title="Superskrip" />
          <TB ik="color" title="Warna font" />
          <TB ik="highlight" title="Sorot" />
        </Grup>

        <Grup>
          <TB ik="bullets" title="Poin" />
          <TB ik="numbers" title="Penomoran" />
          <TB ik="multi" title="Daftar bertingkat" />
          <TB ik="idown" title="Kurangi indentasi" />
          <TB ik="iup" title="Tambah indentasi" />
          <TB ik="alignL" title="Rata kiri" />
          <TB ik="alignC" title="Rata tengah" />
          <TB ik="alignR" title="Rata kanan" />
          <TB ik="alignJ" title="Rata kanan-kiri" />
          <TB ik="linespace" title="Spasi Antar Baris" />
          <TB ik="shading" title="Peneduh" />
          <TB ik="borders" title="Batas" />
        </Grup>

        <Grup>
          {['Normal', 'Judul', 'Heading 1'].map((g) => (
            <span key={g} className="flex h-[46px] w-[62px] items-center justify-center rounded border border-[#e0e0e0] bg-white px-1 text-center text-[11px] leading-tight text-[#333]">{g}</span>
          ))}
        </Grup>

        <Grup>
          <TB ik="find" title="Temukan" />
          <TB ik="replace" title="Ganti" />
          <TB ik="select" title="Pilih" />
        </Grup>
      </div>
    </div>
  );
}

export function BarStatusOnlyoffice({ halaman = 1, total = 1, zoom = 100, onZoom, simpan = 'Tersimpan' }) {
  return (
    <div className="flex h-[26px] shrink-0 items-center gap-3 border-t border-[#d5d5d5] bg-[#f1f1f1] px-3 text-[11.5px] text-[#555]">
      <span className="tabular-nums" title="Halaman aktif dari total halaman">Halaman {halaman} dari {total}</span>
      <span className="h-3.5 w-px bg-[#d0d0d0]" />
      <span className="flex items-center gap-1"><G d={IK.wordcount} /> Cacah kata</span>
      <span className="mx-auto">English - United States <span className="text-[#888]">▾</span></span>
      <span className="flex items-center gap-1">
        <button type="button" onClick={() => onZoom && onZoom(-10)} className="rounded px-1 hover:bg-[#e2e2e2]" title="Perkecil">−</button>
        <span className="tabular-nums" title={simpan}>Perbesar {zoom}%</span>
        <button type="button" onClick={() => onZoom && onZoom(10)} className="rounded px-1 hover:bg-[#e2e2e2]" title="Perbesar">+</button>
      </span>
    </div>
  );
}
