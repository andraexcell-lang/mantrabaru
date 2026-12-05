// Generator ikon PNG tanpa dependensi (zlib bawaan Node)
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.join(process.cwd(), 'public');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'word-addin'), { recursive: true });

const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return (buf) => {
    let c = 0xffffffff;
    for (const b of buf) c = t[(c ^ b) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
})();

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}

function png(w, h, pixels) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    pixels.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const mix = (a, b, t) => a + (b - a) * t;
function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy || 1;
  let t = ((px - x1) * dx + (py - y1) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = x1 + t * dx;
  const cy = y1 + t * dy;
  return Math.hypot(px - cx, py - cy);
}

function drawIcon(size) {
  const S = size;
  const px = Buffer.alloc(S * S * 4);
  const r = S * 0.22;
  const gambar = S * 0.085; // tebal garis M
  const segs = [
    [0.30, 0.71, 0.30, 0.31],
    [0.30, 0.31, 0.50, 0.55],
    [0.50, 0.55, 0.70, 0.31],
    [0.70, 0.31, 0.70, 0.71],
  ].map((s) => s.map((v) => v * S));
  const SS = 3;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      let bgA = 0;
      let fgA = 0;
      let goldA = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const fx = x + (sx + 0.5) / SS;
          const fy = y + (sy + 0.5) / SS;
          // rounded rect cover
          const dx = Math.max(r - fx, 0, fx - (S - r));
          const dy = Math.max(r - fy, 0, fy - (S - r));
          const inside = fx >= 0 && fy >= 0 && fx <= S && fy <= S && Math.hypot(dx, dy) <= r;
          if (inside) bgA++;
          let d = Math.min(...segs.map(([x1, y1, x2, y2]) => segDist(fx, fy, x1, y1, x2, y2)));
          if (inside && d <= gambar / 2) fgA++;
          // titik emas di ujung M kanan bawah
          if (inside && Math.hypot(fx - 0.705 * S, fy - 0.755 * S) <= S * 0.055) goldA++;
        }
      }
      const n = SS * SS;
      const i = (y * S + x) * 4;
      const aBg = bgA / n;
      const aFg = fgA / n;
      const aGold = goldA / n;
      // warna: biru #2563EB di atas transparan, lalu putih, lalu emas
      let rCol = 37, gCol = 99, bCol = 235;
      let a = aBg;
      // campur putih (fg) di dalam biru
      const tFg = aBg ? Math.min(1, aFg / Math.max(aBg, 0.001)) : 0;
      rCol = mix(rCol, 255, tFg);
      gCol = mix(gCol, 255, tFg);
      bCol = mix(bCol, 255, tFg);
      const tGold = aBg ? Math.min(1, aGold / Math.max(aBg, 0.001)) : 0;
      rCol = mix(rCol, 201, tGold);
      gCol = mix(gCol, 162, tGold);
      bCol = mix(bCol, 39, tGold);
      px[i] = Math.round(rCol);
      px[i + 1] = Math.round(gCol);
      px[i + 2] = Math.round(bCol);
      px[i + 3] = Math.round(a * 255);
    }
  }
  return png(S, S, px);
}

for (const s of [512, 192, 80, 32, 16]) {
  const buf = drawIcon(s);
  fs.writeFileSync(path.join(OUT, `icon-${s}.png`), buf);
  if (s === 16 || s === 32 || s === 80) fs.writeFileSync(path.join(OUT, 'word-addin', `icon-${s}.png`), buf);
}
fs.copyFileSync(path.join(OUT, 'icon-512.png'), path.join(OUT, 'apple-touch-icon.png'));
console.log('ikon dibuat:', fs.readdirSync(OUT).join(', '));