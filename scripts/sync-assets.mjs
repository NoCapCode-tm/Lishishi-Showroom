import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicImagesDir = path.join(rootDir, 'public', 'images');
const fallbackAssetDirs = [
  path.join(rootDir, 'src', 'assets', 'images'),
  path.join(rootDir, 'src', 'assets')
];
const outPath = path.join(rootDir, 'src', 'data', 'availableAssets.json');

const ALLOWED_EXTS = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif']);
const PRIORITY = ['.webp', '.avif', '.jpg', '.jpeg', '.png'];

if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

// If user drops images in src/assets or src/assets/images, mirror them into public/images
for (const srcDir of fallbackAssetDirs) {
  if (!fs.existsSync(srcDir)) continue;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const ext = path.extname(entry.name).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) continue;
    const srcFile = path.join(srcDir, entry.name);
    const destFile = path.join(publicImagesDir, entry.name);
    if (!fs.existsSync(destFile)) {
      fs.copyFileSync(srcFile, destFile);
    }
  }
}

const manifest = {};
const grouped = new Map();

for (const file of fs.readdirSync(publicImagesDir, { withFileTypes: true })) {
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

fs.writeFileSync(outPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(`Synced ${Object.keys(manifest).length} image asset(s) to ${outPath}`);
