// Combine QA screenshots into one contact sheet for quick review.
// Usage: node scripts/qa-sheet.mjs <dir> <prefix> <out.jpg> [tileWidth] [cols]
import { readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const [dir, prefix, outFile, tw = "240", cols = "6"] = process.argv.slice(2);
const files = readdirSync(dir)
  .filter((f) => f.startsWith(prefix) && f.endsWith(".png"))
  .sort((a, b) => order(a) - order(b));
const W = Number(tw);
const C = Number(cols);
const tiles = await Promise.all(files.map((f) => sharp(join(dir, f)).resize({ width: W }).toBuffer({ resolveWithObject: true })));
const H = Math.max(...tiles.map((t) => t.info.height));
const rows = Math.ceil(tiles.length / C);
await sharp({ create: { width: C * (W + 6), height: rows * (H + 6), channels: 3, background: "#444" } })
  .composite(tiles.map((t, i) => ({ input: t.data, left: (i % C) * (W + 6), top: Math.floor(i / C) * (H + 6) })))
  .jpeg({ quality: 72 })
  .toFile(outFile);
console.log(files.map((f, i) => `${i + 1}:${f}`).join("  "));

function order(f) {
  const ids = ["top", "story", "stories", "services", "films", "about", "process", "gallery", "instagram", "contact", "footer"];
  return ids.findIndex((id) => f.endsWith(`-${id}.png`));
}
