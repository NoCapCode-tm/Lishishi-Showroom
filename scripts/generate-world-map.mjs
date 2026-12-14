import { writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getMapJSON } from 'dotted-map';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_FILE = resolve(__dirname, '../src/data/worldMap.json');

const mapJson = getMapJSON({
  height: 68,
  grid: 'vertical',
  region: {
    lat: { min: -54, max: 71 },
    lng: { min: -168, max: 180 }
  }
});

writeFileSync(OUT_FILE, mapJson, 'utf8');

const parsed = JSON.parse(mapJson);
console.log(
  `Generated dotted-map world grid (${parsed.width}x${parsed.height}, ${Object.keys(parsed.points).length} land dots) at ${OUT_FILE}`
);
