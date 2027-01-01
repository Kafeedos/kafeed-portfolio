// QA: exercise every interactive surface and capture screenshots.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

const BASE = process.env.QA_URL || "http://127.0.0.1:5173/";
const OUT = "references/qa";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
const ok = (name, condition, extra = "") => results.push(`${condition ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`);

// ---------- Desktop flows ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(450);
  const introVisible = await page.locator(".intro").isVisible().catch(() => false);
  const lockedDuringIntro = await page.evaluate(() => document.documentElement.classList.contains("is-locked"));
  await page.screenshot({ path: `${OUT}/loader.png` });
  ok("loader visible at start", introVisible);
  ok("scroll locked during intro", lockedDuringIntro);
  await page.waitForTimeout(3800);
  ok("intro unmounted after finish", (await page.locator(".intro").count()) === 0);
  ok("scroll unlocked after intro", !(await page.evaluate(() => document.documentElement.classList.contains("is-locked"))));

  // Menu overlay
  await page.click(".site-nav__menu");
  await page.waitForTimeout(500);
  ok("menu opens", await page.locator("#site-menu").isVisible());
  ok("menu sets aria-expanded", (await page.getAttribute(".site-nav__menu", "aria-expanded")) === "true");
  await page.screenshot({ path: `${OUT}/menu-desktop.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  ok("Escape closes menu", (await page.locator("#site-menu").count()) === 0);
  ok("focus returns to menu button", await page.evaluate(() => document.activeElement?.classList.contains("site-nav__menu")));

  // Jump to work via nav link
  await page.evaluate(() => document.querySelector('#work').scrollIntoView());
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${OUT}/showcase-start.png` });

  // Open shift walkthrough via center play (scroll to stage start)
  await page.evaluate(() => {
    const track = document.querySelector(".showcase__track");
    window.scrollTo(0, track.getBoundingClientRect().top + window.scrollY + 20);
  });
  await page.waitForTimeout(700);
  await page.click(".showcase__play");
  await page.waitForTimeout(650);
  ok("shift dialog opens", await page.locator("dialog.modal[open]").count() === 1);
  await page.screenshot({ path: `${OUT}/shift-intro.png` });
  await page.click(".shift-intro .pill--pink");
  await page.waitForTimeout(650);
  await page.screenshot({ path: `${OUT}/shift-step1.png` });
  ok("shift step 1 has ticket stage", (await page.locator(".shift-ticket__stage").innerText()) === "LISTEN");
  for (let i = 2; i <= 4; i++) {
    await page.click(".shift-dialog__foot .pill--pink");
    await page.waitForTimeout(550);
    const stage = await page.locator(".shift-ticket__stage").innerText();
    ok(`shift step ${i} stage`, ["CHECK", "FIX", "CLOSE"].includes(stage), stage);
    if (i === 3) await page.screenshot({ path: `${OUT}/shift-step3.png` });
  }
  ok("shift end state visible", await page.locator(".shift-end").isVisible());
  await page.screenshot({ path: `${OUT}/shift-step4.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  ok("Escape closes shift dialog", await page.locator("dialog.modal[open]").count() === 0);
  ok("scroll unlocked after dialog", !(await page.evaluate(() => document.documentElement.classList.contains("is-locked"))));

  // Case dialog from card
  await page.locator(".case-card__cta").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/cases-desktop.png` });
  await page.locator(".case-card__cta").first().click();
  await page.waitForTimeout(600);
  ok("case dialog opens", (await page.locator(".case-dialog__title").innerText()) === "THE HOTLINE");
  await page.screenshot({ path: `${OUT}/case-dialog.png` });
  await page.click(".case-dialog__foot .pill--outline");
  await page.waitForTimeout(450);
  ok("next case switches content", (await page.locator(".case-dialog__title").innerText()) === "THE ROLLOUT");
  // backdrop click closes
  await page.mouse.click(20, 450);
  await page.waitForTimeout(350);
  ok("backdrop click closes case dialog", await page.locator("dialog.modal[open]").count() === 0);

  // Accordion
  await page.evaluate(() => document.querySelector("#experience").scrollIntoView());
  await page.waitForTimeout(1100);
  const roleBtn = page.locator(".role__toggle").nth(1);
  const expandedBefore = await roleBtn.getAttribute("aria-expanded");
  await roleBtn.click();
  await page.waitForTimeout(650);
  const expandedAfter = await roleBtn.getAttribute("aria-expanded");
  ok("role accordion toggles", expandedBefore === "false" && expandedAfter === "true", `${expandedBefore} → ${expandedAfter}`);
  await page.screenshot({ path: `${OUT}/experience-desktop.png` });

  // Field note dialog
  await page.evaluate(() => document.querySelector("#notes").scrollIntoView());
  await page.waitForTimeout(1100);
  await page.screenshot({ path: `${OUT}/notes-desktop.png` });
  await page.locator(".note-card__hit").nth(1).click();
  await page.waitForTimeout(600);
  ok("note dialog opens", (await page.locator(".note-dialog__title").innerText()) === "Calm is a process");
  await page.screenshot({ path: `${OUT}/note-dialog.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Contact
  await page.evaluate(() => document.querySelector("#contact").scrollIntoView());
  await page.waitForTimeout(1100);
  await page.screenshot({ path: `${OUT}/contact-desktop.png` });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.click(".copy-btn");
  await page.waitForTimeout(350);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => ""));
  ok("copy email writes clipboard", clip === "kafeedos@gmail.com", clip);
  ok("copy email updates status", (await page.locator(".copy-btn span").innerText()) === "Copied");
  ok("copy live region announces", (await page.locator(".contact__direct [role=status]").innerText()) === "Email copied");

  // Form validation + mailto
  await page.click(".contact-form__submit");
  await page.waitForTimeout(250);
  const invalid = await page.evaluate(() => document.querySelector(".contact-form input[name=name]").matches(":invalid"));
  ok("empty form blocked by validation", invalid);
  await page.fill("input[name=name]", "Ada Test");
  await page.fill("input[name=email]", "ada@example.com");
  await page.fill("input[name=company]", "Test Co");
  await page.fill("textarea[name=message]", "Hello there, testing the form.");
  let mailto = "";
  page.on("request", (r) => { if (r.url().startsWith("mailto:")) mailto = r.url(); });
  await page.evaluate(() => {
    window.__orig = window.location.href;
  });
  // Intercept navigation attempts to mailto by stubbing location? Simpler: inspect status after submit.
  await page.click(".contact-form__submit").catch(() => {});
  await page.waitForTimeout(500);
  const status = await page.locator(".contact-form__status").innerText();
  ok("form submit shows status text", status.includes("Opening your email app"), status);
  await page.screenshot({ path: `${OUT}/contact-form-filled.png` });

  ok("no console/page errors (desktop)", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// ---------- Mobile flows ----------
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(4200);
  await page.click(".site-nav__menu");
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/menu-mobile.png` });
  ok("mobile menu opens", await page.locator("#site-menu").isVisible());
  const menuOverflow = await page.evaluate(() => {
    const m = document.querySelector(".menu");
    return m.scrollHeight > m.clientHeight + 2 ? "scrolls" : "fits";
  });
  ok("mobile menu layout", true, menuOverflow);
  await page.locator(".menu__link").nth(2).click();
  await page.waitForTimeout(1300);
  ok("menu closes after link", (await page.locator("#site-menu").count()) === 0);
  await page.evaluate(() => {
    const track = document.querySelector(".showcase__track");
    window.scrollTo(0, track.getBoundingClientRect().top + window.scrollY + 8);
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/mobile-showcase-start.png` });
  await page.locator(".showcase__play").click({ force: true });
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/mobile-shift-intro.png` });
  await page.click(".shift-intro .pill--pink");
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/mobile-shift-step1.png` });
  const dialogFits = await page.evaluate(() => {
    const frame = document.querySelector(".modal__frame");
    const r = frame.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), vw: window.innerWidth };
  });
  ok("mobile shift dialog fits width", dialogFits.w <= dialogFits.vw - 16, JSON.stringify(dialogFits));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  await page.evaluate(() => document.querySelector(".case-card__cta").scrollIntoView({ block: "center" }));
  await page.waitForTimeout(800);
  await page.locator(".case-card__cta").first().click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${OUT}/mobile-case-dialog.png` });
  const caseOverflow = await page.evaluate(() => ({
    docW: document.documentElement.scrollWidth,
    vw: window.innerWidth,
    modalScroll: document.querySelector(".modal__viewport")?.scrollHeight > document.querySelector(".modal__viewport")?.clientHeight,
  }));
  ok("mobile case dialog no horizontal overflow", caseOverflow.docW <= caseOverflow.vw, JSON.stringify(caseOverflow));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  ok("no page errors (mobile)", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// ---------- Reduced motion ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(1400);
  ok("reduced motion: no loader", (await page.locator(".intro").count()) === 0);
  ok("reduced motion: nav CTA visible", await page.locator(".site-nav__cta").isVisible());
  const heroLocked = await page.evaluate(() => document.documentElement.classList.contains("is-locked"));
  ok("reduced motion: page unlocked", !heroLocked);
  await page.screenshot({ path: `${OUT}/reduced-hero.png` });
  await page.evaluate(() => document.querySelector("#work").scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/reduced-showcase.png` });
  const stat = await page.evaluate(() => {
    const el = document.querySelector(".showcase__stage");
    const cap = document.querySelector(".showcase__caption");
    const cs = getComputedStyle(el);
    return { pos: cs.position, h: el.getBoundingClientRect().height, capVis: getComputedStyle(cap).visibility, capOp: getComputedStyle(cap).opacity };
  });
  ok("reduced motion: showcase static", stat.pos === "relative" && stat.capVis === "visible", JSON.stringify(stat));
  await page.evaluate(() => document.querySelector("#experience").scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/reduced-experience.png` });
  await page.evaluate(() => document.querySelector("#notes").scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/reduced-notes.png` });
  const hiddenReveals = await page.evaluate(() =>
    [...document.querySelectorAll("[data-reveal]")].filter((el) => +getComputedStyle(el).opacity < 0.99).length,
  );
  ok("reduced motion: all reveal items visible", hiddenReveals === 0, `${hiddenReveals} hidden`);
  await page.evaluate(() => document.querySelector("#contact").scrollIntoView());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/reduced-contact.png` });
  ok("no page errors (reduced)", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

console.log(results.join("\n"));
console.log(`\n${results.filter((r) => r.startsWith("FAIL")).length} failed / ${results.length} checks`);
await browser.close();
