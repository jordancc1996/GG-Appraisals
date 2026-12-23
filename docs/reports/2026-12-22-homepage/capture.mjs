import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const outDir = path.resolve("docs/reports/2026-12-22-homepage");
fs.mkdirSync(outDir, { recursive: true });

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const widths = [
  { name: "390", width: 390, height: 844 },
  { name: "1440", width: 1440, height: 900 },
];
const sides = [
  { name: "old", origin: "http://127.0.0.1:4323" },
  { name: "new", origin: "http://127.0.0.1:4322" },
];

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--hide-scrollbars"],
});

async function capture(side, viewport, fullPage) {
  const page = await browser.newPage();
  await page.setViewport({
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
  });
  const url = `${side.origin}/`;
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (fullPage) {
    await page.evaluate(async () => {
      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      const height = document.body.scrollHeight;
      for (let y = 0; y < height; y += 600) {
        window.scrollTo(0, y);
        await delay(50);
      }
      window.scrollTo(0, 0);
      await delay(200);
    });
  }
  const suffix = fullPage ? "" : "-top";
  const file = path.join(outDir, `${side.name}-home-${viewport.name}${suffix}.png`);
  await page.screenshot({ path: file, fullPage });
  console.log("SHOT", path.basename(file), url);
  await page.close();
}

for (const viewport of widths) {
  for (const side of sides) {
    await capture(side, viewport, true);
    await capture(side, viewport, false);
  }
}

const motionPage = await browser.newPage();
await motionPage.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await motionPage.emulateMediaFeatures([
  { name: "prefers-reduced-motion", value: "reduce" },
]);
await motionPage.goto("http://127.0.0.1:4322/", {
  waitUntil: "networkidle0",
  timeout: 60000,
});
const motion = await motionPage.evaluate(() => {
  const video = document.querySelector(".hero-video");
  const poster = document.querySelector(".hero-poster");
  const videoStyle = video ? getComputedStyle(video) : null;
  const posterStyle = poster ? getComputedStyle(poster) : null;
  return {
    videoDisplay: videoStyle?.display ?? null,
    posterDisplay: posterStyle?.display ?? null,
    posterSrc: poster?.getAttribute("src") ?? null,
  };
});
console.log("REDUCE_MOTION", JSON.stringify(motion));
await motionPage.screenshot({
  path: path.join(outDir, "new-home-1440-reduce-motion-top.png"),
  fullPage: false,
});
await motionPage.close();

await browser.close();
