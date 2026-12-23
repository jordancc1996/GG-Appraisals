import path from "node:path";
import puppeteer from "puppeteer-core";

const outDir = path.resolve("docs/reports/2026-12-22-education");
const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--hide-scrollbars"],
});

const shots = [
  { name: "old-education-390-top.png", url: "http://127.0.0.1:4323/education", width: 390, height: 844 },
  { name: "new-education-390-top.png", url: "http://127.0.0.1:4322/education", width: 390, height: 844 },
  { name: "old-analyze-deal-390-top.png", url: "http://127.0.0.1:4323/education/analyze-deal", width: 390, height: 844 },
  { name: "new-analyze-deal-390-top.png", url: "http://127.0.0.1:4322/education/analyze-deal", width: 390, height: 844 },
  { name: "old-cap-rate-1440-top.png", url: "http://127.0.0.1:4323/education/cap-rate", width: 1440, height: 900 },
  { name: "new-cap-rate-1440-top.png", url: "http://127.0.0.1:4322/education/cap-rate", width: 1440, height: 900 },
];

for (const shot of shots) {
  const page = await browser.newPage();
  await page.setViewport({ width: shot.width, height: shot.height, deviceScaleFactor: 1 });
  await page.goto(shot.url, { waitUntil: "networkidle0", timeout: 60000 });
  await page.screenshot({ path: path.join(outDir, shot.name), fullPage: false });
  console.log("SHOT", shot.name);
  await page.close();
}

await browser.close();
