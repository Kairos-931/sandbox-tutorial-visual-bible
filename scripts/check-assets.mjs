import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
let catalogRows = 0;
let promptFiles = 0;

function exists(target) {
  return fs.existsSync(target);
}

function readFrontMatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  return match[1];
}

function collectPromptFiles(dir) {
  if (!exists(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectPromptFiles(full);
    if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'README.md') return [full];
    return [];
  });
}

const catalogPath = path.join(root, 'examples', 'prologue', 'catalog.csv');
const lines = fs.readFileSync(catalogPath, 'utf8').trim().split(/\r?\n/);
const header = lines.shift().split(',');

for (const line of lines) {
  if (!line.trim()) continue;
  const cells = line.split(',');
  const row = Object.fromEntries(header.map((name, i) => [name, cells[i] ?? '']));
  catalogRows += 1;

  for (const field of ['image', 'prompt']) {
    const target = path.join(root, row[field]);
    if (!exists(target)) errors.push(`${row.id}: missing ${field} -> ${row[field]}`);
  }

  if (!row.id.match(/^A\d+-\d+-\d+$/)) {
    errors.push(`${row.id}: invalid id format`);
  }
}

for (const file of collectPromptFiles(path.join(root, 'examples'))) {
  promptFiles += 1;
  const frontMatter = readFrontMatter(file);
  if (!frontMatter) {
    errors.push(`${path.relative(root, file)}: missing front matter`);
    continue;
  }

  const id = frontMatter.match(/^id:\s*(.+)$/m)?.[1]?.trim();
  if (!id) errors.push(`${path.relative(root, file)}: missing id`);

  const image = frontMatter.match(/^image:\s*(.+)$/m)?.[1]?.trim();
  if (image && !image.includes('替换')) {
    const target = path.resolve(path.dirname(file), image);
    if (!exists(target)) errors.push(`${path.relative(root, file)}: missing image -> ${image}`);
  }

  const refsBlock = frontMatter.match(/^references:\s*\r?\n((?:\s+- .+\r?\n?)*)/m)?.[1] ?? '';
  const refs = [...refsBlock.matchAll(/^\s+-\s+(.+)$/gm)].map((m) => m[1].trim());
  for (const ref of refs) {
    if (ref.includes('替换')) continue;
    const target = path.resolve(path.dirname(file), ref);
    if (!exists(target)) errors.push(`${path.relative(root, file)}: missing reference -> ${ref}`);
  }
}

if (errors.length) {
  console.error(`Asset check failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Asset check passed: ${catalogRows} catalog rows, ${promptFiles} prompt files, references exist.`);
