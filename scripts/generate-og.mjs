// Builds public/assets/og-image.png (1200×630) from the live hero.
// Uses the reduced-motion layout so the loader, pin and intro are skipped and the
// whole hero fits the 1200×630 frame. Start `npm run dev` (or set OG_URL to the preview URL) first.
import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const url = process.env.OG_URL || "http://127.0.0.1:5173/";
const out = resolve("public/assets/og-image.png");
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForFunction(
    () => [...document.querySelectorAll(".hero-tile img")].every((img) => img.complete && img.naturalWidth > 0),
    null,
    { timeout: 30000 },
  );
  await page.waitForTimeout(900);
  const shot = await page.screenshot({ type: "png" });
  await sharp(shot).resize(1200, 630, { fit: "cover", position: "centre" }).png({ compressionLevel: 9 }).toFile(out);
  console.log(`og-image written: ${out}`);
} finally {
  await browser.close();
}
