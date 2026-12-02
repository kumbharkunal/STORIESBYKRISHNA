import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 320, height: 760 } })).newPage();
await p.addInitScript(() => sessionStorage.setItem("sbk-seen", "1"));
await p.goto("http://localhost:3000", { waitUntil: "networkidle" });
await p.waitForTimeout(800);
console.log(await p.evaluate(() => {
  const W = document.documentElement.clientWidth;
  const out = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > W + 1 && getComputedStyle(el).position !== "fixed" && !el.closest("ol[data-track], [data-row], ul.snap-x")) {
      out.push(`${el.tagName.toLowerCase()} right=${Math.round(r.right)} w=${Math.round(r.width)} "${(el.textContent || "").trim().slice(0, 30)}" .${String(el.className).slice(0, 60)}`);
    }
  }
  return `clientWidth=${W} scrollWidth=${document.documentElement.scrollWidth}\n` + out.slice(0, 12).join("\n");
}));
await b.close();
