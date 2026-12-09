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

function readExampleImages() {
  const file = path.join(root, 'examples', 'image-examples.csv');
  const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const header = lines.shift().split(',');
  const idx = Object.fromEntries(header.map((name, i) => [name, i]));
  return new Set(
    lines
      .filter((line) => line.trim())
      .map((line) => line.split(',')[idx.path])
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
const exampleImages = readExampleImages();
const assetFiles = new Set();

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

  if (row.image.startsWith('EXAMPLE://')) {
    const pathInRepo = row.image.slice('EXAMPLE://'.length);
    if (!exampleImages.has(pathInRepo)) {
      errors.push(`${row.id}: EXAMPLE image is not in examples/image-examples.csv -> ${pathInRepo}`);
    }
    if (!exists(path.join(root, pathInRepo))) {
      errors.push(`${row.id}: missing EXAMPLE image -> ${pathInRepo}`);
    }
  } else if (!row.image.startsWith('EXTERNAL://')) {
    errors.push(`${row.id}: catalog image must use EXAMPLE:// or EXTERNAL://`);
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

  const assetFile = frontMatter.match(/^asset_file:\s*(.+)$/m)?.[1]?.trim();
  if (assetFile) {
    if (!assetFile.match(/^A(?:0\d|10)_[A-Z][A-Z0-9]*_P\d{2}_I\d{2}(?:_[A-Z][A-Z0-9]*)?_(?:ART|PAGE|DEMO|CMP|MASK|REF)_V\d{2}\.(?:png|jpg)$/)) {
      errors.push(`${path.relative(root, file)}: invalid asset_file format -> ${assetFile}`);
    }
    if (assetFiles.has(assetFile)) {
      errors.push(`${path.relative(root, file)}: duplicate asset_file -> ${assetFile}`);
    }
    assetFiles.add(assetFile);
  }

  const image = frontMatter.match(/^image:\s*(.+)$/m)?.[1]?.trim();
  if (image?.startsWith('EXAMPLE://')) {
    const pathInRepo = image.slice('EXAMPLE://'.length);
    if (!exampleImages.has(pathInRepo)) {
      errors.push(`${path.relative(root, file)}: EXAMPLE image is not in examples/image-examples.csv -> ${pathInRepo}`);
    }
    if (!exists(path.join(root, pathInRepo))) {
      errors.push(`${path.relative(root, file)}: missing EXAMPLE image -> ${pathInRepo}`);
    }
  } else if (image && !image.startsWith('EXTERNAL://')) {
    errors.push(`${path.relative(root, file)}: image must use EXAMPLE:// or EXTERNAL://`);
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
  const relative = path.relative(root, file).replaceAll('\\', '/');
  if (!exampleImages.has(relative)) {
    errors.push(`${relative}: binary image is not in examples/image-examples.csv`);
  }
}

for (const examplePath of exampleImages) {
  if (!exists(path.join(root, examplePath))) {
    errors.push(`examples/image-examples.csv: missing file -> ${examplePath}`);
  }
}

if (errors.length) {
  console.error(`Asset check failed (${errors.length}):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Asset check passed: ${catalogRows} catalog rows, ${promptFiles} prompt files, external references valid, only approved example images in repo.`);
