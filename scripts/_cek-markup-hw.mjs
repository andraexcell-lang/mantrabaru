import fs from 'node:fs';
const h = fs.readFileSync('docs/live-capture/_ssr-studio-6f.html', 'utf8');
const cek = [
  ['--hw-font inline', '--hw-font:&quot;Times New Roman&quot;, &quot;Times New Roman&quot;, Times, serif'],
  ['container-type inline-size', 'lg:[container-type:inline-size]'],
  ['padding var hw-kiri', 'lg:pl-[var(--hw-kiri)]'],
  ['h2 kelas live', 'lg:text-[18.67px] lg:font-bold lg:leading-[var(--hw-spasi)]'],
  ['span lg:block BAB', '<span class="lg:block">BAB </span>'],
  ['h3 sub kelas live', 'flex-1 font-semibold text-brand-dark lg:font-bold'],
  ['dk h2 daftar pustaka', '>Daftar Pustaka</h2>'],
  ['setelan ref', 'Setelan referensi proyek ini'],
  ['ol space-y-3', 'space-y-3'],
];
for (const [nama, s] of cek) console.log((h.includes(s) ? 'ADA  ' : 'TIDAK') + ' | ' + nama + '  <<' + s.slice(0, 60) + '>>');
const m = h.match(/--hw-kiri:([0-9.]+)cqw;--hw-kanan:([0-9.]+)cqw;--hw-atas:([0-9.]+)cqw;--hw-bawah:([0-9.]+)cqw;--hw-ukuran:([^;]+);--hw-spasi:([^;]+);/);
console.log('\nvar terhitung:', m ? m.slice(1).join(' | ') : '(tidak ketemu)');
console.log('span BAB:', (h.match(/<span class="lg:block">BAB [IVX]+<\/span>/g) || []).join(', '));
