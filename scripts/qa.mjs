// QA helper: load the local site, capture console errors and take screenshots.
// usage: node scripts/qa.mjs <width> <height> <outPrefix> [scrollFractions...]
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const [width = "1440", height = "900", out = "references/qa/shot", ...rest] = process.argv.slice(2);
const url = process.env.QA_URL || "http://127.0.0.1:5173/";
const fractions = rest.length ? rest.map(Number) : [0];

mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const context = await browser.newContext({ viewport: { width: +width, height: +height }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];
page.on("console", (msg) => {
  if (msg.type() === "error" || msg.type() === "warning") errors.push(`[${msg.type()}] ${msg.text()}`);
});
page.on("pageerror", (err) => errors.push(`[pageerror] ${err.message}`));

await page.goto(url, { waitUntil: "load" });
await page.waitForTimeout(4200);

const info = await page.evaluate(() => ({
  docH: document.documentElement.scrollHeight,
  innerH: window.innerHeight,
  scrollW: document.documentElement.scrollWidth,
  innerW: window.innerWidth,
  phase: document.querySelector(".intro") ? "intro-mounted" : "done",
  fonts: [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight} ${f.style}`),
}));
console.log(JSON.stringify(info, null, 2));

let i = 0;
for (const f of fractions) {
  const y = Math.round(f * (info.docH - info.innerH));
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await page.waitForTimeout(900);
  const file = `${out}-${String(i).padStart(2, "0")}-${Math.round(f * 100)}.png`;
  await page.screenshot({ path: file });
  console.log("shot", file, "y=", y);
  i++;
}

if (errors.length) console.log("CONSOLE:\n" + errors.join("\n"));
else console.log("CONSOLE: clean");

await browser.close();
