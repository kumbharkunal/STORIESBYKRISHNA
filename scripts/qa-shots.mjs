// QA screenshots and overflow checks across the brief's viewports.
// Usage: node scripts/qa-shots.mjs [baseUrl] [tag]
// Writes docs/qa/<tag>/<viewport>-<section>.png and prints overflow per width.
import { chromium, webkit, devices } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3000";
const tag = process.argv[3] ?? "pass";
const out = `docs/qa/${tag}`;
await mkdir(out, { recursive: true });

const SECTIONS = ["top", "story", "stories", "services", "films", "about", "process", "gallery", "instagram", "contact", "footer"];
const VIEWPORTS = [
  { name: "390x844", engine: chromium, opts: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } } },
  { name: "iphone14", engine: webkit, opts: devices["iPhone 14"] },
  { name: "844x390", engine: chromium, opts: { viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } },
  { name: "1440x900", engine: chromium, opts: { viewport: { width: 1440, height: 900 } } },
];

async function prep(page) {
  // Skip the first-visit preloader so every shot shows the page itself.
  await page.addInitScript(() => sessionStorage.setItem("sbk-seen", "1"));
}

const errors = [];
for (const vp of VIEWPORTS) {
  const browser = await vp.engine.launch();
  const ctx = await browser.newContext({ ...vp.opts, reducedMotion: process.env.REDUCE ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${vp.name}: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${vp.name} console: ${m.text()}`));
  await prep(page);
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  for (const id of SECTIONS) {
    await page.evaluate((sid) => {
      const el = sid === "footer" ? document.querySelector("footer") : document.getElementById(sid);
      if (!el) return;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    }, id);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/${vp.name}-${id}.png` });
  }
  await browser.close();
}

// Horizontal overflow at the brief's widths.
const browser = await chromium.launch();
for (const width of [320, 360, 390, 412, 430, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 800 }, isMobile: width < 800, hasTouch: width < 800 });
  const page = await ctx.newPage();
  await prep(page);
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const r = await page.evaluate(() => {
    const doc = document.documentElement;
    const wide = [...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(el).position !== "fixed")
      .filter((el) => !el.closest("[data-track], [data-row], ul.snap-x, .overflow-x-auto"))
      .slice(0, 3)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
    return { scrollWidth: doc.scrollWidth, innerWidth: window.innerWidth, wide };
  });
  console.log(`[overflow] ${width}px scrollWidth=${r.scrollWidth} ${r.scrollWidth > r.innerWidth ? "OVERFLOW " + r.wide.join(" | ") : "ok"}`);
  await ctx.close();
}
await browser.close();
console.log(errors.length ? `[errors]\n${errors.join("\n")}` : "[errors] none");
