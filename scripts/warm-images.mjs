// Warm the deployed image optimizer, so no visitor waits for a first-time encode (an AVIF
// takes about a second to encode the first time a size is asked for). Vercel keeps optimized
// images per source image across deployments, so run this once after a deploy that adds or
// changes images.
//
// Usage: node scripts/warm-images.mjs [baseUrl]   (default: the production URL)
import { readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = (process.argv[2] || "https://storiesbykrishna.vercel.app").replace(/\/$/, "");
// imageSizes + deviceSizes from next.config.ts: every width a srcset can name.
const WIDTHS = [64, 128, 256, 384, 640, 750, 828, 1080, 1280];
// Browsers that take AVIF get AVIF; the rest get WebP. Warm both.
const ACCEPTS = ["image/avif,image/webp,*/*", "image/webp,*/*"];

const srcs = [];
for (const group of ["ig", "ai"]) {
  for (const file of await readdir(join(root, "public/images", group))) {
    if (file.endsWith(".jpg")) srcs.push(`/images/${group}/${file}`);
  }
}
const jobs = srcs.flatMap((src) => WIDTHS.flatMap((w) => ACCEPTS.map((accept) => ({ src, w, accept }))));
const total = jobs.length;
let cold = 0;
let failed = 0;
const t0 = Date.now();

async function worker() {
  while (jobs.length) {
    const { src, w, accept } = jobs.shift();
    try {
      const res = await fetch(`${base}/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`, { headers: { accept } });
      await res.arrayBuffer();
      if (!res.ok) failed++;
      else if ((res.headers.get("x-vercel-cache") || "").toUpperCase() !== "HIT") cold++;
    } catch {
      failed++;
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(
  `${total} variants of ${srcs.length} images in ${((Date.now() - t0) / 1000).toFixed(1)} s: ` +
    `${cold} were encoded now, ${total - cold - failed} were already cached, ${failed} failed`,
);
if (failed) process.exitCode = 1;
