import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const outDir = path.resolve("docs/reports/2026-12-22-prompt-3.2");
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

async function capture(side, viewport) {
  const page = await browser.newPage();
  await page.setViewport({
    width: viewport.width,
    height: viewport.height,
    deviceScaleFactor: 1,
  });
  const url = `${side.origin}/`;
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  const handle = await page.evaluateHandle(() => {
    const heading = [...document.querySelectorAll("h2")].find(
      (node) => node.textContent?.trim() === "Appraisal Request Form",
    );
    return heading?.parentElement ?? heading?.closest("section") ?? null;
  });
  const element = handle.asElement();
  if (!element) {
    throw new Error(`Footer form not found on ${url}`);
  }
  await page.evaluate(() => {
    for (const header of document.querySelectorAll("header, [data-header]")) {
      header.style.display = "none";
    }
  });
  await element.evaluate((node) => {
    const top = node.getBoundingClientRect().top + window.scrollY - 16;
    window.scrollTo(0, Math.max(0, top));
  });
  const file = path.join(
    outDir,
    `${side.name}-footer-form-${viewport.name}.png`,
  );
  await element.screenshot({ path: file });
  const info = await element.evaluate((node) => {
    const submit = node.querySelector('button[type="submit"]');
    const notes = node.querySelector("textarea");
    return {
      submitClass: submit?.className ?? "",
      notesClass: notes?.className ?? "",
      submitSize: submit ? getComputedStyle(submit).fontSize : "",
      notesMinHeight: notes ? getComputedStyle(notes).minHeight : "",
    };
  });
  console.log("SHOT", path.basename(file), url, JSON.stringify(info));
  await page.close();
}

for (const viewport of widths) {
  for (const side of sides) {
    await capture(side, viewport);
  }
}

await browser.close();
