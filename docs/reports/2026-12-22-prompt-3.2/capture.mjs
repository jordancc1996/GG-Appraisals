import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const outDir = path.resolve("docs/reports/2026-12-22-prompt-3.2");
fs.mkdirSync(outDir, { recursive: true });

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const pages = [
  { slug: "faq", path: "/faq" },
  { slug: "faq-how-long", path: "/faq/how-long-does-residential-appraisal-take" },
  { slug: "blogs", path: "/blogs" },
  { slug: "blog-2", path: "/blog/2" },
];
const widths = [
  { name: "390", width: 390, height: 844 },
  { name: "1440", width: 1440, height: 900 },
];
const sides = [
  { name: "old", origin: process.env.OLD_ORIGIN || "http://127.0.0.1:4323" },
  { name: "new", origin: process.env.NEW_ORIGIN || "http://127.0.0.1:4322" },
];

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--hide-scrollbars"],
});

async function capture(side, pageInfo, viewport) {
  const page = await browser.newPage();
  await page.setViewport({
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
  });
  const url = `${side.origin}${pageInfo.path}`;
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(async () => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const height = document.body.scrollHeight;
    for (let y = 0; y < height; y += 600) {
      window.scrollTo(0, y);
      await delay(50);
    }
    window.scrollTo(0, 0);
  });
  const file = path.join(outDir, `${side.name}-${pageInfo.slug}-${viewport.name}.png`);
  await page.screenshot({ path: file, fullPage: true });
  const size = await page.evaluate(() => ({
    w: document.documentElement.scrollWidth,
    h: document.documentElement.scrollHeight,
    title: document.title,
  }));
  console.log("SHOT", path.basename(file), url, `${size.w}x${size.h}`, size.title);
  await page.close();
}

for (const pageInfo of pages) {
  for (const viewport of widths) {
    for (const side of sides) {
      await capture(side, pageInfo, viewport);
    }
  }
}

await browser.close();
