import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_IMAGES = path.resolve(__dirname, '../dist/images');

if (!fs.existsSync(DIST_IMAGES)) {
  process.exit(0);
}

let removed = 0;
for (const entry of fs.readdirSync(DIST_IMAGES)) {
  const full = path.join(DIST_IMAGES, entry);
  if (fs.statSync(full).isFile() && /\.(png|jpe?g|md)$/i.test(entry)) {
    fs.unlinkSync(full);
    removed += 1;
  }
}

console.log(`Removed ${removed} raw unoptimized file(s) from dist/images (keeping dist/images/opt/).`);
