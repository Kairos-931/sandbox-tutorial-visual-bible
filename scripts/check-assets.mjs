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

function readManifestIds() {
  const file = path.join(root, 'assets', 'reference-manifest.csv');
  const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const header = lines.shift().split(',');
  const idx = Object.fromEntries(header.map((name, i) => [name, i]));
  return new Set(
    lines
      .filter((line) => line.trim())
      .map((line) => line.split(',')[idx.ref_id])
  );
}

function readFrontMatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match?.[1] ?? null;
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

function findBinaryImages(dir) {
  if (!exists(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return findBinaryImages(full);
    return /\.(png|jpe?g|webp|gif|psd|tiff?)$/i.test(entry.name) ? [full] : [];
  });
}

const manifestIds = readManifestIds();

const catalogPath = path.join(root, 'examples', 'prologue', 'catalog.csv');
const lines = fs.readFileSync(catalogPath, 'utf8').trim().split(/\r?\n/);
const header = lines.shift().split(',');

for (const line of lines) {
  if (!line.trim()) continue;
  const cells = line.split(',');
  const row = Object.fromEntries(header.map((name, i) => [name, cells[i] ?? '']));
  catalogRows += 1;

  const promptPath = path.join(root, row.prompt);
  if (!exists(promptPath)) errors.push(`${row.id}: missing prompt -> ${row.prompt}`);

  if (!row.image.startsWith('EXTERNAL://')) {
    errors.push(`${row.id}: catalog image must use EXTERNAL:// with no binary asset in repo`);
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
  if (image && !image.startsWith('EXTERNAL://')) {
    errors.push(`${path.relative(root, file)}: image must use EXTERNAL://`);
  }

  const refsBlock = frontMatter.match(/^references:\s*\r?\n((?:\s+- .+\r?\n?)*)/m)?.[1] ?? '';
  const refs = [...refsBlock.matchAll(/^\s+-\s+(.+)$/gm)].map((m) => m[1].trim());
  for (const ref of refs) {
    if (!manifestIds.has(ref)) {
      errors.push(`${path.relative(root, file)}: unknown reference -> ${ref}`);
    }
  }
}

const binaries = findBinaryImages(root).filter((file) => !file.includes(`${path.sep}.git${path.sep}`));
for (const file of binaries) {
  errors.push(`${path.relative(root, file)}: binary image is not allowed in this repository`);
}

if (errors.length) {
  console.error(`Asset check failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Asset check passed: ${catalogRows} catalog rows, ${promptFiles} prompt files, external references valid, no images in repo.`);
