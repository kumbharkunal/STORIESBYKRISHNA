import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const SECTIONS = ["top", "story", "stories", "services", "films", "about", "process", "gallery", "instagram", "contact"];

async function open(page: Page, opts: { reduce?: boolean } = {}) {
  // Skip the first-visit preloader; it has its own test below.
  await page.addInitScript(() => sessionStorage.setItem("sbk-seen", "1"));
  if (opts.reduce) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  // GSAP loads at the first sign of a person; move the pointer like one, then wait for it.
  await page.mouse.move(8, 8);
  await page.waitForFunction(() => document.documentElement.classList.contains("motion-ready"));
  await page.waitForTimeout(600);
}

const isMobile = (name: string) => name !== "desktop-chrome";

test("loads without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500); // let the preloader finish
  expect(errors).toEqual([]);
});

test("GSAP waits for a person; decorative fonts wait for the first paint", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/motion-ready/);
  await expect(html).toHaveClass(/fonts-late/);
  await page.mouse.move(20, 20);
  await expect(html).toHaveClass(/motion-ready/, { timeout: 5000 });
});

test("first visit shows the preloader, which can be skipped", async ({ page }) => {
  await page.goto("/");
  const pre = page.locator("[data-preloader]");
  await page.keyboard.press("Escape").catch(() => undefined);
  await expect(pre).toHaveCount(0, { timeout: 4000 });
  expect(await page.evaluate(() => sessionStorage.getItem("sbk-seen"))).toBe("1");
});

test("no horizontal overflow at 320, 360, 390 and 1440 px", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-chrome", "viewport-driven, run once");
  for (const width of [320, 360, 390, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth, `width ${width}`).toBeLessThanOrEqual(width);
  }
});

for (const reduce of [false, true]) {
  test(`section screenshots (reduced motion ${reduce ? "on" : "off"})`, async ({ page }, info) => {
    await open(page, { reduce });
    for (const id of SECTIONS) {
      await page.evaluate((sid) => {
        const el = document.getElementById(sid);
        if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
      }, id);
      await page.waitForTimeout(700);
      await page.screenshot({ path: `docs/qa/playwright/${info.project.name}-${id}-${reduce ? "reduce" : "motion"}.png` });
    }
  });
}

test("mobile menu opens and closes 20 times cleanly", async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), "phones only");
  await open(page);
  const button = page.getByRole("button", { name: /open menu|close menu/i });
  for (let i = 0; i < 20; i++) {
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-menu a").first()).toBeVisible();
    await expect(page.locator("main")).toHaveAttribute("inert", "");
    await page.waitForTimeout(650);
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    // Scroll lock and inert are released when the close animation completes.
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow), { timeout: 3000 }).toBe("");
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    await expect(button).toBeFocused();
  }
  // Scrolling still works after all that.
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(600);
});

test("menu link closes the menu and lands on its section", async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), "phones only");
  await open(page);
  await page.getByRole("button", { name: /open menu/i }).click();
  await page.waitForTimeout(700);
  await page.locator("#mobile-menu").getByRole("link", { name: /What we capture/ }).click();
  await page.waitForTimeout(2200);
  const top = await page.evaluate(() => document.getElementById("services")!.getBoundingClientRect().top);
  expect(Math.abs(top)).toBeLessThan(80);
});

test("desktop nav anchors land on their sections", async ({ page }, info) => {
  test.skip(isMobile(info.project.name), "desktop only");
  await open(page);
  for (const [label, id] of [["Services", "services"], ["About", "about"], ["Contact", "contact"]] as const) {
    // The pill hides on scroll down; a small scroll up brings it back, as for a person.
    await page.mouse.wheel(0, -120);
    await page.waitForTimeout(700);
    await page.locator("header").getByRole("link", { name: label, exact: true }).click();
    await page.waitForTimeout(2200);
    const top = await page.evaluate((sid) => document.getElementById(sid)!.getBoundingClientRect().top, id);
    expect(Math.abs(top), label).toBeLessThan(80);
  }
});

// A first jump past Services, whose rows hold placeholder heights until they render. The
// phone case makes the menu's tap the first interaction, which is also what loads Lenis.
test("first menu tap, then a jump past Services, lands on its section", async ({ page }, info) => {
  test.skip(!isMobile(info.project.name), "phones only");
  await page.addInitScript(() => sessionStorage.setItem("sbk-seen", "1"));
  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /open menu/i }).click();
  await page.waitForTimeout(900);
  await page.locator("#mobile-menu").getByRole("link", { name: "Films", exact: true }).click();
  // The page stays put while the menu closes (about 0.65 s), then scrolls.
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.waitForTimeout(2500);
  const top = await page.evaluate(() => document.getElementById("films")!.getBoundingClientRect().top);
  expect(Math.abs(top - 16)).toBeLessThan(40);
});

test("first desktop jump past Services lands on its section", async ({ page }, info) => {
  test.skip(isMobile(info.project.name), "desktop only");
  await open(page);
  await page.locator("header").getByRole("link", { name: "Films", exact: true }).click();
  await page.waitForTimeout(2600);
  const top = await page.evaluate(() => document.getElementById("films")!.getBoundingClientRect().top);
  expect(Math.abs(top - 16)).toBeLessThan(40);
});

test("inquiry form builds the right WhatsApp URL", async ({ page }) => {
  await open(page);
  await page.evaluate(() => {
    (window as unknown as { __opened?: string }).__opened = undefined;
    window.open = ((url: string) => {
      (window as unknown as { __opened?: string }).__opened = url;
      return null;
    }) as typeof window.open;
  });
  const form = page.locator("#contact form");
  await form.scrollIntoViewIfNeeded();
  // Validation first: empty submit shows errors and opens nothing.
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  await expect(form.getByRole("alert").first()).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { __opened?: string }).__opened)).toBeUndefined();

  await form.getByLabel("Your name").fill("Asha");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await form.getByLabel("Event").selectOption("Wedding");
  await form.getByLabel("Date (optional)").fill("2027-02-12");
  await form.getByLabel("City or venue").fill("Wani");
  await form.getByLabel("Anything else").fill("Two days, haldi and wedding.");
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  const opened = await page.evaluate(() => (window as unknown as { __opened?: string }).__opened);
  const text = "Hi Stories By Krishna! I'm Asha. Event: Wedding on 12 Feb 2027 at Wani. Two days, haldi and wedding.";
  expect(opened).toBe(`https://wa.me/919921904785?text=${encodeURIComponent(text)}`);
});

test("axe: no serious or critical violations", async ({ page }) => {
  await open(page, { reduce: true });
  // Sections below the fold stay deferred (content-visibility) until someone scrolls near
  // them. Walk the page first, as a person would, so axe audits what they would see.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .exclude("nextjs-portal")
    .analyze();
  const bad = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(bad.map((v) => `${v.id}: ${v.nodes.length} node(s) ${v.nodes[0]?.target}`)).toEqual([]);
});
