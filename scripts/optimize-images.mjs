import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = dirname(fileURLToPath(import.meta.url));
function dirname(p) {
  return path.dirname(p);
}

const ROOT = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'public', 'images');
const OPT_DIR = path.join(SRC_DIR, 'opt');
const OUT_JSON = path.join(ROOT, 'src', 'data', 'optimizedAssets.json');

const TARGET_WIDTHS = [800, 1440, 2560];
const EXT_RE = /\.(png|jpe?g)$/i;

fs.mkdirSync(OPT_DIR, { recursive: true });

const files = fs
  .readdirSync(SRC_DIR)
  .filter((name) => EXT_RE.test(name) && !name.startsWith('.'))
  .sort();

const manifest = {};
let generatedCount = 0;
let totalRawBytes = 0;
let totalOptBytes = 0;

for (const file of files) {
  const srcPath = path.join(SRC_DIR, file);
  const stat = fs.statSync(srcPath);
  totalRawBytes += stat.size;
  const stem = path.basename(file, path.extname(file));

  const meta = await sharp(srcPath).metadata();
  const origW = meta.width || 1440;
  const origH = meta.height || 900;

  const widths = TARGET_WIDTHS.filter((w) => w < origW);
  if (origW <= TARGET_WIDTHS[TARGET_WIDTHS.length - 1] && !widths.includes(origW)) {
    widths.push(origW);
  }
  const uniqueWidths = [...new Set(widths)].sort((a, b) => a - b);

  const srcsetParts = [];
  for (const w of uniqueWidths) {
    const outName = `${stem}-${w}.webp`;
    const outPath = path.join(OPT_DIR, outName);
    const needsBuild =
      !fs.existsSync(outPath) || fs.statSync(outPath).mtimeMs < stat.mtimeMs;

    if (needsBuild) {
      await sharp(srcPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: w >= 2000 ? 78 : 80, effort: 4 })
        .toFile(outPath);
      generatedCount += 1;
    }

    totalOptBytes += fs.statSync(outPath).size;
    srcsetParts.push(`/images/opt/${outName} ${w}w`);
  }

  // Compact 1200px JPEG for Open Graph / Twitter / Kakao / LINE / WeChat social crawlers
  const ogName = `${stem}-og.jpg`;
  const ogPath = path.join(OPT_DIR, ogName);
  const ogNeedsBuild =
    !fs.existsSync(ogPath) || fs.statSync(ogPath).mtimeMs < stat.mtimeMs;
  if (ogNeedsBuild) {
    await sharp(srcPath)
      .resize({ width: Math.min(origW, 1200), withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(ogPath);
    generatedCount += 1;
  }

  const defaultWidth =
    uniqueWidths.includes(1440) ? 1440 : uniqueWidths[uniqueWidths.length - 1];

  manifest[stem] = {
    width: origW,
    height: origH,
    src: `/images/opt/${stem}-${defaultWidth}.webp`,
    srcset: srcsetParts.join(', '),
    og: `/images/opt/${ogName}`,
    widths: uniqueWidths
  };
}

fs.writeFileSync(OUT_JSON, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

const rawMB = (totalRawBytes / (1024 * 1024)).toFixed(1);
const optMB = (totalOptBytes / (1024 * 1024)).toFixed(1);
console.log(
  `Optimized ${files.length} image(s) (${generatedCount} new files written). Raw masters: ${rawMB} MB | All WebP variants combined: ${optMB} MB -> ${OUT_JSON}`
);
