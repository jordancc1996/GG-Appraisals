import fs from "node:fs";
import path from "node:path";

const mainDist = path.resolve(
  "C:/Users/jorda/AppData/Local/Temp/gg-appraisals-main-html/dist",
);
const branchDist = path.resolve("dist");

function walk(root, dir = root, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(root, full, files);
    else if (entry.name.endsWith(".html")) {
      files.push(path.relative(root, full).split(path.sep).join("/"));
    }
  }
  return files;
}

function normalize(html) {
  return html.replace(/\/_astro\/Base\.[A-Za-z0-9_-]+\.css/g, "/_astro/Base.HASH.css");
}

const files = walk(mainDist).sort();
let identical = 0;
const changed = [];
for (const file of files) {
  const a = normalize(fs.readFileSync(path.join(mainDist, file), "utf8"));
  const b = normalize(fs.readFileSync(path.join(branchDist, file), "utf8"));
  if (a === b) identical += 1;
  else changed.push(file);
}
console.log("identical after css hash normalize", identical);
console.log("changed", changed.length);
for (const file of changed) console.log(file);

const mainCss = fs.readdirSync(path.join(mainDist, "_astro")).filter((name) => name.startsWith("Base.") && name.endsWith(".css"));
const branchCss = fs.readdirSync(path.join(branchDist, "_astro")).filter((name) => name.startsWith("Base.") && name.endsWith(".css"));
console.log("main css", mainCss);
console.log("branch css", branchCss);
const mainCssText = fs.readFileSync(path.join(mainDist, "_astro", mainCss[0]), "utf8");
const branchCssText = fs.readFileSync(path.join(branchDist, "_astro", branchCss[0]), "utf8");
console.log("css equal", mainCssText === branchCssText);
console.log("main css bytes", mainCssText.length, "branch css bytes", branchCssText.length);
