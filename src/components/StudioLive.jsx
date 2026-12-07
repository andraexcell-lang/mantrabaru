import fs from 'node:fs';
import path from 'node:path';
import StudioAksi from './StudioAksi';
import StudioPilihTeks from './StudioPilihTeks';

// Halaman Studio (editor naskah) direkam dari live supaya tampilannya sama persis:
// seluruh isi <main> (sidebar studio + bilah alat + kanvas naskah + modal) disimpan
// apa adanya di public/rekaman/studio/<id>.html lalu ditampilkan di sini.
export function bacaRekamanStudio(id) {
  if (!id || !/^[A-Za-z0-9._-]+$/.test(id)) return null;
  try {
    return fs.readFileSync(path.join(process.cwd(), 'public', 'rekaman', 'studio', id + '.html'), 'utf8');
  } catch {
    return null;
  }
}

export default function StudioLive({ id, html }) {
  return (
    <div>
      <div data-studio-naskah dangerouslySetInnerHTML={{ __html: html }} />
      <StudioAksi id={id} />
      <StudioPilihTeks />
    </div>
  );
}
