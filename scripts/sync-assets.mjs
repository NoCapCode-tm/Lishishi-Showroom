import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const imagesDir = path.join(rootDir, 'public', 'images');
const outPath = path.join(rootDir, 'src', 'data', 'availableAssets.json');

const ALLOWED_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif']);
const PRIORITY = ['.webp', '.avif', '.jpg', '.jpeg', '.png'];

const manifest = {};

if (fs.existsSync(imagesDir)) {
  const files = fs.readdirSync(imagesDir, { withFileTypes: true });
  const grouped = new Map();

  for (const file of files) {
    if (!file.isFile()) continue;
    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) continue;
    const stem = path.basename(file.name, path.extname(file.name));
    if (!grouped.has(stem)) grouped.set(stem, []);
    grouped.get(stem).push({ ext, name: file.name });
  }

  for (const [stem, entries] of grouped.entries()) {
    entries.sort((a, b) => PRIORITY.indexOf(a.ext) - PRIORITY.indexOf(b.ext));
    manifest[stem] = entries[0].name;
  }
}

fs.writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(`Synced ${Object.keys(manifest).length} image asset(s) to ${outPath}`);
