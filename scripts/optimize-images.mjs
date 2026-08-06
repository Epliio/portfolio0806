import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "../node_modules/.pnpm/sharp@0.34.5/node_modules/sharp/lib/index.js";

const publicDir = path.resolve("public");
const sourcePattern = /\.(png|jpe?g)$/i;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (sourcePattern.test(entry.name)) files.push(absolute);
  }
  return files;
}

const sources = await walk(publicDir);
let sourceBytes = 0;
let outputBytes = 0;
let converted = 0;

for (const source of sources) {
  const output = source.replace(sourcePattern, ".webp");
  const sourceInfo = await stat(source);
  sourceBytes += sourceInfo.size;

  let outputInfo = null;
  try {
    outputInfo = await stat(output);
  } catch {
    // Generate a missing derivative.
  }

  if (!outputInfo || outputInfo.mtimeMs < sourceInfo.mtimeMs) {
    await sharp(source, { failOn: "none" })
      .rotate()
      .resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 90, effort: 4, smartSubsample: true })
      .toFile(output);
    outputInfo = await stat(output);
    converted += 1;
  }

  outputBytes += outputInfo.size;
}

const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2);
console.log(`Converted ${converted}/${sources.length} images`);
console.log(`Original: ${mb(sourceBytes)} MB`);
console.log(`WebP: ${mb(outputBytes)} MB`);
