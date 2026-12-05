import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Custom Skripsi' };

export default function Page() {
  return (
    <ToolPage
      kind="custom"
      judul="Lanjutkan Skripsi"
      desc="Lanjutkan dokumen yang sudah berjalan tanpa mengulang bab sebelumnya."
      kredit={TOOL_FORM.custom.kredit}
      fields={[
        { type: 'heading', label: 'Jenis dan metode penelitian' },
        { name: 'metode', label: 'Metode yang dipakai', type: 'text', placeholder: 'Kuantitatif eksplanatori' },
        { type: 'heading', label: 'Identitas mahasiswa dan kampus' },
        { name: 'nama', label: 'Nama', type: 'text', placeholder: 'Nama lengkap' },
        { name: 'nim', label: 'NIM', type: 'text' },
        { name: 'kampus', label: 'Kampus', type: 'text' },
        { name: 'prodi', label: 'Program studi', type: 'text' },
        { name: 'fakultas', label: 'Fakultas', type: 'text' },
        { type: 'heading', label: 'Skripsi yang Sedang Berjalan *' },
        { name: 'judul', label: 'Judul skripsi berjalan', type: 'textarea', required: true },
        { name: 'progres', label: 'Bab yang sudah selesai', type: 'select', options: ['Bab I', 'Bab I–II', 'Bab I–III', 'Bab I–IV'] },
        { type: 'heading', label: 'Pengaturan sitasi' },
        { name: 'gayaSitasi', label: 'Gaya sitasi', type: 'select', options: ['APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago'] },
        { type: 'heading', label: 'Susunan BAB' },
        { name: 'susunan', label: 'Struktur bab', type: 'select', options: ['Struktur baku Bab I–V', 'Tanpa susunan bab kustom'] },
      ]}
    />
  );
}