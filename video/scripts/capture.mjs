// Captures mobile screenshots of the running portfolio site for the reel.
// Usage: start the site (npm run dev in the repo root), then `npm run capture` here.
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, "../public/shots");
const SITE = process.env.SITE_URL ?? "http://localhost:8080";

const VIEW = { width: 390, height: 844 };
const MAX_SECTION_HEIGHT = 2100; // css px captured from the top of each section
const SECTIONS = ["thesis", "experience", "skills", "projects", "research", "certifications", "gallery"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({
  viewport: VIEW,
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  colorScheme: "dark",
});

await page.goto(SITE, { waitUntil: "networkidle" });
await sleep(1500);

// 1) Hero, exactly as a phone shows it (navigation included).
await page.screenshot({ path: path.join(outDir, "hero.jpg"), type: "jpeg", quality: 92 });

// 2) Walk the whole page so lazy sections mount and scroll-in animations finish.
const walk = async () => {
  let y = 0;
  for (;;) {
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    if (y >= total) break;
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await sleep(140);
    y += 380;
  }
};
await walk();
await walk(); // second pass: sections that mounted late during the first one
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(600);

// 3) Hide floating UI (nav bar, chat button, back-to-top) but keep full-screen backgrounds.
await page.evaluate(() => {
  for (const el of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed") continue;
    const r = el.getBoundingClientRect();
    const fullScreen = r.width >= innerWidth - 2 && r.height >= innerHeight - 2;
    if (!fullScreen) el.style.setProperty("visibility", "hidden", "important");
  }
});

// 4) One tall capture per section.
const report = {};
for (const id of SECTIONS) {
  const box = await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { top: r.top + scrollY, height: r.height };
  }, id);
  if (!box) {
    report[id] = "missing";
    continue;
  }
  const height = Math.min(box.height, MAX_SECTION_HEIGHT);
  await page.screenshot({
    path: path.join(outDir, `${id}.jpg`),
    type: "jpeg",
    quality: 90,
    fullPage: true,
    clip: { x: 0, y: box.top, width: VIEW.width, height },
  });
  report[id] = { cssHeight: Math.round(height), sectionHeight: Math.round(box.height) };
}

console.log(JSON.stringify(report, null, 2));

// Captured heights (css px) so the video knows how far each shot can scroll.
const heights = { hero: VIEW.height };
for (const [id, r] of Object.entries(report)) if (typeof r === "object") heights[id] = r.cssHeight;
await writeFile(path.resolve(here, "../src/shots.json"), JSON.stringify(heights, null, 2) + "\n");
await browser.close();
