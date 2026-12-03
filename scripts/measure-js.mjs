// First-load JS for "/": gzip bytes of every script fetched until `load` + 2 s idle,
// on a Pixel 7 profile. The lazy WebGL (develop shader) chunk is reported separately,
// as the budget excludes it. Next 16 no longer prints First Load JS in `next build`.
// Usage: node scripts/measure-js.mjs [url]
import { chromium, devices } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3100";
const browser = await chromium.launch();
const ctx = await browser.newContext({ ...devices["Pixel 7"] });
const page = await ctx.newPage();
const scripts = [];
page.on("response", async (res) => {
  const type = res.request().resourceType();
  if (type !== "script") return;
  try {
    const sizes = await res.request().sizes();
    const body = await res.text();
    scripts.push({
      url: res.url().replace(url, ""),
      transfer: sizes.responseBodySize,
      encoding: res.headers()["content-encoding"] ?? "none",
      webgl: body.includes("uProgress") && body.includes("gl_FragColor"),
    });
  } catch {}
});
const resp = await page.goto(url, { waitUntil: "load" });
const html = (await resp?.text()) ?? "";
await page.waitForTimeout(2000);
await browser.close();

// First-load = scripts the HTML references (what the page needs to render and hydrate),
// the same definition Next.js used for "First Load JS". Everything else is a lazy chunk
// (GSAP, Lenis, the cursor, the WebGL develop) fetched after load or on interaction.
const inHtml = new Set([...html.matchAll(/(?:src|href)="(\/_next\/static\/chunks\/[^"]+\.js)"/g)].map((m) => m[1]));
const kb = (n) => (n / 1024).toFixed(1);
const sum = (list) => list.reduce((a, s) => a + s.transfer, 0);
const first = scripts.filter((s) => inHtml.has(s.url));
const lazy = scripts.filter((s) => !inHtml.has(s.url));
for (const s of scripts.sort((a, b) => b.transfer - a.transfer)) {
  const tag = s.webgl ? "[webgl]" : inHtml.has(s.url) ? "[first]" : "[lazy] ";
  console.log(`${kb(s.transfer).padStart(7)} KB  ${s.encoding.padEnd(5)} ${tag} ${s.url.slice(0, 80)}`);
}
console.log(`\nFirst-load JS (referenced by the HTML): ${kb(sum(first))} KB over ${first.length} files (budget 180 KB)`);
console.log(`Lazy JS fetched by load + 2 s: ${kb(sum(lazy))} KB (WebGL ${kb(sum(lazy.filter((s) => s.webgl)))} KB)`);
