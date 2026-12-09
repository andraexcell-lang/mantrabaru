// Sisipkan referensiDocx (runs dari live) ke proyek di .data/db.json
import fs from 'fs';

const DB = '.data/db.json';
const ID = '6f36b7fe-3156-45da-8907-df845d161421';
const runs = JSON.parse(fs.readFileSync('docs/live-capture/_ref-live-runs.json', 'utf8'));

const db = JSON.parse(fs.readFileSync(DB, 'utf8'));
const p = (db.proyek || []).find((x) => x.id === ID);
if (!p) { console.error('proyek tak ditemukan'); process.exit(1); }

// jaga-jaga: backup
fs.writeFileSync('.data/db.backup-before-refdocx.json', JSON.stringify(db, null, 2), 'utf8');

p.referensiDocx = runs;
fs.writeFileSync(DB, JSON.stringify(db, null, 2), 'utf8');
console.log('referensiDocx diset:', runs.length, 'entri; total run:', runs.reduce((a, r) => a + r.runs.length, 0));
