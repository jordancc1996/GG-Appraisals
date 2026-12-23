import fs from "node:fs";
import path from "node:path";
import { extractPage, pathToFile } from "../../../scripts/page-extract.mjs";

const root = path.resolve(".");
const baseline = JSON.parse(fs.readFileSync(path.join(root, "docs", "baseline.json"), "utf8"));
const expected = baseline.pages.find((page) => page.path === "/");
const html = fs.readFileSync(pathToFile(path.join(root, "dist"), "/"), "utf8");
const actual = extractPage(html, "/");

const fields = [
  "title",
  "description",
  "canonical",
  "ogImage",
  "jsonLdTypes",
  "externalLinks",
];
for (const field of fields) {
  const pass = JSON.stringify(expected[field]) === JSON.stringify(actual[field]);
  console.log(field, pass ? "PASS" : "FAIL");
  if (!pass) {
    console.log(" expected", JSON.stringify(expected[field]));
    console.log(" actual  ", JSON.stringify(actual[field]));
  }
}

console.log("\nHEADINGS expected");
for (const heading of expected.headings) console.log(`  h${heading.level} ${heading.text}`);
console.log("HEADINGS actual");
for (const heading of actual.headings) console.log(`  h${heading.level} ${heading.text}`);

const expectedLinks = expected.internalLinks.map((href) =>
  href === "/trends-analysis" ? "/market-insights" : href,
);
console.log("\nLINKS expected rewritten trends");
console.log(JSON.stringify(expectedLinks));
console.log("LINKS actual");
console.log(JSON.stringify(actual.internalLinks));

console.log("\nMAIN TEXT equal without trends card/link text?");
const strippedExpected = expected.mainText
  .replace(
    " Trends & Analysis Expert analysis of market trends, growth patterns, and economic indicators. Read Analysis",
    "",
  )
  .replace(" Market Insights Trends & Analysis Investment Blog", " Market Insights Investment Blog");
console.log("stripped expected equals actual:", strippedExpected === actual.mainText);
if (strippedExpected !== actual.mainText) {
  const max = Math.max(strippedExpected.length, actual.mainText.length);
  for (let i = 0; i < max; i += 1) {
    if (strippedExpected[i] !== actual.mainText[i]) {
      console.log("first diff at", i);
      console.log("expected", strippedExpected.slice(Math.max(0, i - 80), i + 80));
      console.log("actual  ", actual.mainText.slice(Math.max(0, i - 80), i + 80));
      break;
    }
  }
}
