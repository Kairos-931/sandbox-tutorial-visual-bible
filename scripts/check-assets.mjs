import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = path.join(root, 'catalog', 'prologue.csv');
const lines = fs.readFileSync(catalogPath, 'utf8').trim().split(/\r?\n/);
const header = lines.shift().split(',');
const idx = Object.fromEntries(header.map((name, i) => [name, i]));
const errors = [];
let checked = 0;

for (const line of lines) {
  if (!line.trim()) continue;
  const cells = line.split(',');
  const row = Object.fromEntries(header.map((name, i) => [name, cells[i] ?? '']));
  checked += 1;

  for (const field of ['image', 'prompt']) {
    const target = path.join(root, row[field]);
    if (!fs.existsSync(target)) {
      errors.push(`${row.id}: missing ${field} -> ${row[field]}`);
    }
  }

  if (!row.id.match(/^A\d+-\d+-\d+$/)) {
    errors.push(`${row.id}: invalid id format`);
  }
}

if (errors.length) {
  console.error(`Asset check failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Asset check passed: ${checked} catalog rows, images and prompts exist.`);
