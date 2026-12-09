// Analisis cepat: apakah gambar mirip tangkapan layar UI (warna dominan sedikit & area datar) atau foto.
import sharp from 'sharp';

for (const f of process.argv.slice(2)) {
  const meta = await sharp(f).metadata();
  const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
  const ch = info.channels;
  const peta = new Map();
  let n = 0;
  for (let y = 0; y < info.height; y += 3) {
    for (let x = 0; x < info.width; x += 3) {
      const i = (y * info.width + x) * ch;
      const k = `${data[i] >> 4},${data[i + 1] >> 4},${data[i + 2] >> 4}`;
      peta.set(k, (peta.get(k) || 0) + 1);
      n++;
    }
  }
  const urut = [...peta.entries()].sort((a, b) => b[1] - a[1]);
  const top = urut.slice(0, 6).map(([k, v]) => `#${k.split(',').map(s => (+s * 17).toString(16).padStart(2, '0')).join('')}=${(100 * v / n).toFixed(1)}%`);
  const baris = [];
  for (const frac of [0.02, 0.08, 0.2, 0.5, 0.8, 0.95]) {
    const y = Math.min(info.height - 1, Math.round(info.height * frac));
    const row = await sharp(f).extract({ left: 0, top: y, width: info.width, height: 1 }).raw().toBuffer({ resolveWithObject: true });
    let r = 0, g = 0, b = 0;
    for (let x = 0; x < info.width; x++) { r += row.data[x * ch]; g += row.data[x * ch + 1]; b += row.data[x * ch + 2]; }
    baris.push(`y${y}=rgb(${Math.round(r / info.width)},${Math.round(g / info.width)},${Math.round(b / info.width)})`);
  }
  console.log(f.split(/[\\/]/).pop(), meta.width + 'x' + meta.height, '| warna unik(4bit):', urut.length, '|', top.join(' '));
  console.log('   baris:', baris.join(' '));
}
