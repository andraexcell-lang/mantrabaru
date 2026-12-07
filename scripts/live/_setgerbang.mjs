import fs from 'node:fs';
const p = '.data/db.json';
const db = JSON.parse(fs.readFileSync(p, 'utf8'));
db.gerbangProyek = ['8ee249b2-1f79-447c-afc6-97d503e85a24', 'c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c'];
db.presence = {};
fs.writeFileSync(p, JSON.stringify(db, null, 2));
console.log('gerbangProyek', db.gerbangProyek, '| presence', JSON.stringify(db.presence));
