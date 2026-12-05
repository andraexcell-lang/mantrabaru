import AlatForm from '@/components/AlatForm';
import { TOOL_FORM, TOOLS } from '@/lib/seed/tools';

/**
 * Kerangka halaman alat dasbor: judul + deskripsi + formulir generik.
 * Formulir diambil dari TOOL_FORM bila `fields` tidak diberikan.
 */
export default function ToolPage({ kind, judul, desc, catatan, fields, kredit, aksi, tombol, extra }) {
  const cfg = TOOL_FORM[kind] || {};
  const tool = TOOLS[kind] || {};
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{tool.ikon || '✨'} {tool.label || kind}</p>
        <h1 className="h-title mt-1 text-2xl">{judul || cfg.aksi || kind}</h1>
        {(desc || tool.desc) && <p className="muted mt-1 text-sm">{desc || tool.desc}</p>}
      </div>
      {extra}
      <AlatForm
        kind={kind}
        fields={fields || cfg.fields || []}
        aksi={tombol || cfg.tombol || 'Jalankan'}
        presetNama={aksi || cfg.aksi}
        kredit={kredit ?? cfg.kredit ?? 0}
        catatan={catatan}
      />
    </div>
  );
}