// Builds responsive WebP copies of the client-supplied catalog photos.
// The originals are 2-3 MB each; browsers download one of these copies instead.
// Usage: node scripts/prepare-catalog-refresh-media.mjs
import { readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

export const catalogRefreshWidths = [480, 960, 1600];
const dir = path.resolve("public/images/catalog-refresh");

const files = (await readdir(dir)).filter((name) => /\.(jpe?g|png)$/i.test(name));
let written = 0;
for (const file of files) {
  const input = path.join(dir, file);
  const { width } = await sharp(input).metadata();
  const base = file.replace(/\.(jpe?g|png)$/i, "");
  for (const target of catalogRefreshWidths.filter((w) => w <= width)) {
    const output = path.join(dir, `${base}-${target}.webp`);
    if (existsSync(output)) continue;
    await sharp(input).rotate().resize({ width: target }).webp({ quality: 78 }).toFile(output);
    written += 1;
  }
}
console.log(`catalog-refresh: ${files.length} source images, ${written} WebP files written.`);
