import puppeteer from "puppeteer-core";

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: ["--hide-scrollbars"],
});

async function measure(origin, width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(`${origin}/`, { waitUntil: "networkidle0", timeout: 60000 });
  const data = await page.evaluate(() => {
    const labels = [
      "Request Appraisal",
      "Ask About Financing",
      "FAQ",
      "Contact",
      "Learn More",
      "Request an Appraisal",
    ];
    return labels.map((label) => {
      const nodes = [...document.querySelectorAll("a,button")].filter(
        (el) => el.textContent.trim() === label && el.className.includes("btn-luxury"),
      );
      const el = nodes[0];
      if (!el) return { label, missing: true };
      const rect = el.getBoundingClientRect();
      const style = getComputedStyle(el);
      return {
        label,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        fontSize: style.fontSize,
        padding: `${style.paddingTop} ${style.paddingRight} ${style.paddingBottom} ${style.paddingLeft}`,
        className: el.className,
      };
    });
  });
  await page.close();
  return data;
}

for (const viewport of [
  { name: "1440", width: 1440, height: 900 },
  { name: "390", width: 390, height: 844 },
]) {
  console.log("VIEWPORT", viewport.name);
  console.log("OLD", JSON.stringify(await measure("http://127.0.0.1:4323", viewport.width, viewport.height), null, 2));
  console.log("NEW", JSON.stringify(await measure("http://127.0.0.1:4322", viewport.width, viewport.height), null, 2));
}

await browser.close();
