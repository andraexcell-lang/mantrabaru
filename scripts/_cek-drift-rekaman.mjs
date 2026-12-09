import fs from 'node:fs';
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/<!--[\s\S]*?-->/g, ' ');
const teks = (h) => dec(h.replace(/<[^>]+>/g, '\u0001')).split('\u0001').map((t) => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
const kelas = (h) => [...h.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' '));

const baru = mainOf(fs.readFileSync('docs/live-capture/live-studio-09dbb143.html', 'utf8'));
const lama = fs.readFileSync('public/rekaman/studio/09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8');
console.log('main baru:', baru.length, 'b | rekaman lama:', lama.length, 'b');
const t1 = teks(baru), t2 = teks(lama);
console.log('teks baru:', t1.length, '| teks lama:', t2.length);
let beda = 0, first = [];
for (let i = 0; i < Math.max(t1.length, t2.length); i++) { if ((t1[i] || '') !== (t2[i] || '')) { beda++; if (first.length < 15) first.push([i, t1[i], t2[i]]); } }
for (const [i, a, b] of first) console.log('#' + (i + 1) + '\n  BARU: ' + (a || '').slice(0, 120) + '\n  LAMA: ' + (b || '').slice(0, 120));
console.log('TOTAL teks beda:', beda, '/', Math.max(t1.length, t2.length));
const k1 = kelas(baru), k2 = kelas(lama);
let bk = 0; for (let i = 0; i < Math.max(k1.length, k2.length); i++) if ((k1[i] || '') !== (k2[i] || '')) bk++;
console.log('TOTAL kelas beda:', bk, '/', Math.max(k1.length, k2.length));
// simpan main baru untuk dipakai
fs.writeFileSync('docs/live-capture/_main-baru-09dbb143.html', baru);
