import { execFileSync } from 'node:child_process';

const coba = 8;
for (let i = 1; i <= coba; i++) {
  try {
    console.log(`\n=== percobaan ${i}/${coba} ===`);
    const out = execFileSync('git', ['push', 'origin', 'main'], { encoding: 'utf8', stdio: 'pipe' });
    console.log(out.trim());
    console.log('PUSH BERHASIL');
    process.exit(0);
  } catch (e) {
    console.log('gagal:', String(e.stderr || e.message).trim().split('\n').slice(-4).join('\n'));
    await new Promise((r) => setTimeout(r, 8000));
  }
}
console.log('SEMUA PERCOBAAN GAGAL');
process.exit(1);