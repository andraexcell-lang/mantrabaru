// Coba push berulang (jaringan tidak stabil): max 6 percobaan, jeda 15 s.
import { execSync } from 'node:child_process';
const jeda = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 1; i <= 6; i++) {
  try {
    const out = execSync('git push origin main', { cwd: process.cwd(), stdio: 'pipe', timeout: 240000 }).toString();
    console.log(`PERCOBAAN ${i}: OK\n${out}`);
    process.exit(0);
  } catch (e) {
    const msg = String(e.stderr || e.message || '').split('\n').filter(Boolean).slice(-3).join(' | ');
    console.log(`PERCOBAAN ${i}: GAGAL -> ${msg}`);
    if (i < 6) await jeda(15000);
  }
}
console.log('SELESAI: semua percobaan gagal');
process.exit(1);