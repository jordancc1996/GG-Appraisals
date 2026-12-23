import fs from "node:fs";
import path from "node:path";
import { extractPage, pathToFile } from "../../../scripts/page-extract.mjs";

const root = path.resolve(".");
const distDir = path.join(root, "dist");
const baseline = JSON.parse(fs.readFileSync(path.join(root, "docs", "baseline.json"), "utf8"));
const paths = [
  "/education",
  "/education/real-estate-terminology",
  "/education/understanding-real-estate",
  "/education/defining-good-real-estate",
  "/education/modeling",
  "/education/analyze-deal",
  "/education/how-properties-sold",
  "/education/learning-principles",
  "/education/cap-rate",
  "/education/replacement-cost",
  "/education/property-taxes",
  "/education/risk-management-101",
  "/education/risk-management-example",
  "/education/choose-market-part-1",
  "/education/choose-market-part-2",
  "/education/site-visit",
];

const navSeq = ["/about", "/appraisals", "/articles", "/market-insights", "/blogs", "/education", "/tools", "/tax-appeals", "/request"];

function dropFormBlock(headings) {
  const start = headings.findIndex((h) => h.level === 2 && h.text === "Appraisal Request Form");
  if (start === -1) return headings;
  let end = start + 1;
  while (end < headings.length && !(headings[end].level === 3 && headings[end].text === "GG Appraisals")) {
    end += 1;
  }
  return headings.slice(0, start).concat(headings.slice(end));
}

function dropSecondNav(links) {
  const next = [...links];
  let found = 0;
  for (let i = 0; i <= next.length - navSeq.length; i += 1) {
    if (JSON.stringify(next.slice(i, i + navSeq.length)) === JSON.stringify(navSeq)) {
      found += 1;
      if (found === 2) {
        next.splice(i, navSeq.length);
        break;
      }
    }
  }
  return next;
}

function rewriteTrends(links) {
  const out = [];
  for (const href of links.map((item) => (item === "/trends-analysis" ? "/market-insights" : item))) {
    if (out[out.length - 1] !== href) out.push(href);
  }
  return out;
}

function dropFormLinks(links) {
  const next = [...links];
  const marker = next.findIndex(
    (href, i) =>
      href === "/appraisals" &&
      next[i + 1] === "/tax-appeals" &&
      next[i + 2] === "/request" &&
      next[i + 3] === "/articles",
  );
  if (marker !== -1) next.splice(marker, 3);
  return next;
}

for (const pagePath of paths) {
  const expected = baseline.pages.find((page) => page.path === pagePath);
  const html = fs.readFileSync(pathToFile(distDir, pagePath), "utf8");
  const actual = extractPage(html, pagePath);
  const fields = ["title", "description", "canonical", "ogImage", "jsonLdTypes", "mainText"];
  const fieldResults = {};
  for (const field of fields) {
    fieldResults[field] = JSON.stringify(expected[field]) === JSON.stringify(actual[field]) ? "PASS" : "FAIL";
  }

  const expectedHeadings = dropFormBlock(expected.headings);
  const headingsMatch = JSON.stringify(expectedHeadings) === JSON.stringify(actual.headings);
  const expectedLinks = dropFormLinks(rewriteTrends(expected.internalLinks));
  const actualLinks = dropSecondNav(actual.internalLinks);
  const linksMatch = JSON.stringify(expectedLinks) === JSON.stringify(actualLinks);

  console.log(`\n=== ${pagePath} ===`);
  console.log(JSON.stringify(fieldResults));
  console.log(`headings without form: ${headingsMatch ? "PASS" : "FAIL"}`);
  if (!headingsMatch) {
    console.log(" expected", JSON.stringify(expectedHeadings));
    console.log(" actual  ", JSON.stringify(actual.headings));
  }
  console.log(`internalLinks without mobile nav and form links: ${linksMatch ? "PASS" : "FAIL"}`);
  if (!linksMatch) {
    const max = Math.max(expectedLinks.length, actualLinks.length);
    for (let i = 0; i < max; i += 1) {
      if (expectedLinks[i] !== actualLinks[i]) {
        console.log(`  [${i}] expected=${expectedLinks[i]} actual=${actualLinks[i]}`);
      }
    }
    console.log(`  expected count ${expectedLinks.length} actual count ${actualLinks.length}`);
    console.log("  expected", JSON.stringify(expectedLinks));
    console.log("  actual  ", JSON.stringify(actualLinks));
  }
}
