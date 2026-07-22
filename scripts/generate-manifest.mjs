/**
 * Scans src/assets/videos and writes src/data/videoManifest.json.
 * Run: node scripts/generate-manifest.mjs
 */
import { readdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const videoRoot = join(root, 'src/assets/videos');
const outFile = join(root, 'src/data/videoManifest.json');

function cleanTitle(raw) {
  return raw.replace(/\s*\(aka[^)]*\)/gi, '').trim();
}

function parseFilename(filename) {
  const match = filename.match(/S(\d+)E(\d+)\s+(.+)\.mkv$/i);
  if (!match) return null;
  return {
    season: Number(match[1]),
    number: Number(match[2]),
    title: cleanTitle(match[3].trim()),
    fullTitle: match[3].trim(),
  };
}

const folders = await readdir(videoRoot, { withFileTypes: true });
const episodes = [];

for (const folder of folders) {
  if (!folder.isDirectory()) continue;

  const folderPath = join(videoRoot, folder.name);
  const files = await readdir(folderPath);

  for (const file of files) {
    if (!file.toLowerCase().endsWith('.mkv')) continue;
    const parsed = parseFilename(file);
    if (!parsed) continue;

    episodes.push({
      id: `${parsed.season}-${parsed.number}`,
      season: parsed.season,
      number: parsed.number,
      title: parsed.title,
      fullTitle: parsed.fullTitle,
      folder: folder.name,
      file,
    });
  }
}

episodes.sort((a, b) => a.season - b.season || a.number - b.number);

await writeFile(outFile, JSON.stringify(episodes, null, 2));
console.log(`Wrote ${episodes.length} episodes to videoManifest.json`);
