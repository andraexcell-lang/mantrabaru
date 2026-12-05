/* Kartu dasar — PERSIS kelas live: rounded-card border-kotak border-line bg-card shadow-soft.
 * Catatan: live TIDAK memakai tailwind-merge di sini — bila pemanggil menambahkan
 * kelas radius sendiri (mis. rounded-xl) kedua kelas tetap ada di DOM, jadi kita
 * ikut mempertahankannya agar daftar kelas identik byte-per-byte dengan live. */
export function Card({ className = '', ...props }) {
  const dasar = ['rounded-card', 'border-kotak', 'border-line', 'bg-card', 'shadow-soft'];
  return <div className={[...dasar, className].filter(Boolean).join(' ')} {...props} />;
}

export default Card;
