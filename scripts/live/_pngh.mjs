import fs from 'node:fs';
import { PNG } from 'pngjs';

const dir = 'docs/live-capture';
const minat = ['c79e4bc0', '8ee249b2', '706d725f', '09dbb143'];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.png'))) {
  if (!minat.some((m) => f.includes(m))) continue;
  const png = PNG.sync.read(fs.readFileSync(dir + '/' + f));
  console.log(f.replace('dashboard__member__studio__', '').replace('.png', ''), png.width + 'x' + png.height);
}
