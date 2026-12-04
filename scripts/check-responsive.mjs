// Usage: npm run check:responsive [-- http://localhost:3000]   (needs the app running; uses the installed Chrome)
// Opens each page at phone → desktop sizes, fails when anything pushes the page wider than the screen,
// warns about tap targets under 32px, and saves screenshots to .responsive/ for a visual check.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const BASE = process.argv[2] ?? "http://localhost:3000";
const VIEWPORTS = [
  { name: "phone-360", width: 360, height: 740, touch: true },
  { name: "phone-390", width: 390, height: 844, touch: true },
  { name: "tablet-portrait", width: 768, height: 1024, touch: true },
  { name: "tablet-landscape", width: 1024, height: 768, touch: true },
  { name: "laptop", width: 1440, height: 900, touch: false },
  { name: "desktop", width: 1920, height: 1080, touch: false },
];
const OUT = ".responsive";

const slug = (await (await fetch(`${BASE}/api/cars?limit=1`)).json()).items?.[0]?.slug;
const PAGES = ["/", "/cars", "/brands", ...(slug ? [`/cars/${slug}`] : [])];
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
let failures = 0;
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: vp.touch && vp.width < 768, hasTouch: vp.touch });
  await ctx.addInitScript(() => sessionStorage.setItem("autoverse_started_v1", "1")); // skip the START ENGINE gate
  const page = await ctx.newPage();
  for (const path of PAGES) {
    await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 120_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const clippedByAncestor = (el) => {
        for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
          if (/(hidden|clip|auto|scroll)/.test(getComputedStyle(p).overflowX)) {
            const b = p.getBoundingClientRect();
            if (b.right <= vw + 1 && b.left >= -1) return true;
          }
        }
        return false;
      };
      const label = (el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}`;
      const wide = [...document.querySelectorAll("body *")].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && b.height > 0 && (b.right > vw + 1 || b.left < -1) && !clippedByAncestor(el);
      }).slice(0, 5).map((el) => `${label(el)} (${Math.round(el.getBoundingClientRect().left)}→${Math.round(el.getBoundingClientRect().right)}px)`);
      const small = [...document.querySelectorAll("a, button, select, input, textarea")].filter((el) => {
        const b = el.getBoundingClientRect();
        return b.width > 0 && (b.width < 32 || b.height < 32) && getComputedStyle(el).visibility !== "hidden";
      }).map((el) => `${label(el)} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 18)}"`);
      return { overflow: document.documentElement.scrollWidth > vw, wide, small };
    });
    const file = `${OUT}/${vp.name}${path.replaceAll("/", "_")}.png`.slice(0, 120);
    await page.screenshot({ path: file });
    const tag = `${vp.name.padEnd(16)} ${path}`;
    if (r.overflow) {
      failures++;
      console.log(`✗ ${tag}: tràn ngang — ${r.wide.join(", ") || "không rõ phần tử"}`);
    } else console.log(`✓ ${tag}`);
    if (vp.touch && r.small.length) console.log(`    ⚠ nút nhỏ hơn 32px: ${r.small.slice(0, 4).join(", ")}${r.small.length > 4 ? ` …(+${r.small.length - 4})` : ""}`);
  }
  await ctx.close();
}
await browser.close();
console.log(`\nẢnh chụp trong ${OUT}/. ${failures ? `${failures} trang bị tràn ngang.` : "Không trang nào bị tràn ngang."}`);
process.exit(failures ? 1 : 0);
