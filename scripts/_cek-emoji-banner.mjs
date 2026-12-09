import fs from 'node:fs';
const s = fs.readFileSync('src/components/StudioEditor.jsx', 'utf8');
const i = s.indexOf('progres === 100');
const seg = s.slice(i - 20, i + 900);
for (const l of seg.split('\n')) {
  if (/[^\x00-\x7F]/.test(l)) {
    console.log(JSON.stringify(l.trim()).slice(0, 200));
  }
}
console.log('--- cek emoji benar ---');
console.log('party:', s.includes('🎉🥳🎊'));
console.log('grad:', s.includes('🎓✨'));
console.log('flex:', s.includes('💪'));
console.log('chart:', s.includes('📊'));
console.log('mic:', s.includes('🎤'));
