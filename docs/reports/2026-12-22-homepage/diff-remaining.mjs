import fs from "node:fs";
import path from "node:path";

const mainDist = path.resolve(
  "C:/Users/jorda/AppData/Local/Temp/gg-appraisals-main-html/dist",
);
const branchDist = path.resolve("dist");

function normalize(html) {
  return html.replace(/\/_astro\/Base\.[A-Za-z0-9_-]+\.css/g, "/_astro/Base.HASH.css");
}

function diffs(a, b) {
  const out = [];
  let i = 0;
  while (i < Math.max(a.length, b.length) && out.length < 8) {
    if (a[i] !== b[i]) {
      out.push({
        index: i,
        main: a.slice(Math.max(0, i - 60), i + 100),
        branch: b.slice(Math.max(0, i - 60), i + 100),
      });
      i += 40;
    } else {
      i += 1;
    }
  }
  return out;
}

for (const file of [
  "articles/everything-you-need-to-know-about-property-taxes.html",
  "articles/getting-heloc-with-bad-credit.html",
]) {
  const a = normalize(fs.readFileSync(path.join(mainDist, file), "utf8"));
  const b = normalize(fs.readFileSync(path.join(branchDist, file), "utf8"));
  console.log("FILE", file);
  for (const diff of diffs(a, b)) {
    console.log(" index", diff.index);
    console.log(" main  ", JSON.stringify(diff.main));
    console.log(" branch", JSON.stringify(diff.branch));
  }
}

const mainCss = fs.readFileSync(path.join(mainDist, "_astro", "Base.DZXn2uo_.css"), "utf8");
const branchCss = fs.readFileSync(path.join(branchDist, "_astro", "Base.CumuOS3o.css"), "utf8");
const mainRules = new Set(mainCss.split("}").map((rule) => rule.trim()).filter(Boolean));
const branchRules = new Set(branchCss.split("}").map((rule) => rule.trim()).filter(Boolean));
console.log("CSS RULES ONLY ON BRANCH");
for (const rule of branchRules) {
  if (!mainRules.has(rule)) console.log(rule.slice(0, 200));
}
console.log("CSS RULES ONLY ON MAIN");
for (const rule of mainRules) {
  if (!branchRules.has(rule)) console.log(rule.slice(0, 200));
}
