import fs from 'fs';
const s = fs.readFileSync('src/lib/docx-naskah.js', 'utf8');
const i = s.indexOf("tag === 'ol'");
console.log(JSON.stringify(s.slice(i - 120, i + 340)));