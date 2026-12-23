import fs from "node:fs";
import path from "node:path";

const mainDist = path.resolve(
  "C:/Users/jorda/AppData/Local/Temp/gg-appraisals-main-html/dist",
);
const branchDist = path.resolve("dist");

function firstDiff(a, b) {
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < max; i += 1) {
    if (a[i] !== b[i]) {
      return {
        index: i,
        main: a.slice(Math.max(0, i - 80), i + 120),
        branch: b.slice(Math.max(0, i - 80), i + 120),
      };
    }
  }
  return null;
}

const files = [
  "education.html",
  "404.html",
  "articles/everything-you-need-to-know-about-property-taxes.html",
  "articles/getting-heloc-with-bad-credit.html",
  "index.html",
];

for (const file of files) {
  const a = fs.readFileSync(path.join(mainDist, file), "utf8");
  const b = fs.readFileSync(path.join(branchDist, file), "utf8");
  console.log("FILE", file, "equal", a === b);
  const diff = firstDiff(a, b);
  if (diff) {
    console.log(" index", diff.index);
    console.log(" main  ", JSON.stringify(diff.main));
    console.log(" branch", JSON.stringify(diff.branch));
  }
}
