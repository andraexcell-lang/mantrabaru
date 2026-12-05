import Link from 'next/link';
import ToolPage from '@/components/ToolPage';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { langgananAktif } from '@/lib/kredit';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tanya Dosen AI' };

// Halaman live: chat "Tanya Dosen AI". Bila langganan tidak aktif, tampil penawaran paket.
export default async function Page() {
  const user = await getCurrentUser();
  const status = user ? langgananAktif(user.id) : { aktif: false };
  const judulProyek = user ? getDb().proyek.find((p) => p.userId === user.id)?.judul : '';

  if (!status.aktif) {
    return (
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-blue">🕮 Tanya Dosen AI <span className="badge-blue">AI</span></p>
          <h1 className="h-title mt-1 text-2xl">Tanya apa saja tentang naskahmu</h1>
          <p className="muted mt-1 text-sm">Privat — tidak tampil di grup, tidak terlihat pengguna lain.</p>
        </div>
        <div className="card-pad">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Dosen AI Mantra Riset membaca isi bab <span className="font-semibold">{judulProyek || 'naskahmu'}</span> sesuai pertanyaanmu, lalu menjawab seperti dosen pembimbing.
          </p>
          <p className="muted mt-3 text-sm">Tanya Dosen AI khusus akun dengan paket berlangganan yang masih aktif.</p>
          <Link href="/dashboard/member/billing" className="btn-primary btn-sm mt-4 inline-block">Lihat Paket</Link>
        </div>
      </div>
    );
  }

  return (
    <ToolPage
      kind="dosen-ai"
      judul="Tanya apa saja tentang naskahmu"
      desc="Privat — tidak tampil di grup, tidak terlihat pengguna lain. Dosen AI membaca isi babmu lalu menjawab seperti dosen pembimbing."
      kredit={TOOL_FORM['dosen-ai'].kredit}
    />
  );
}
