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
  return html
    .replace(/\r\n/g, "\n")
    .replace(/\/_astro\/Base\.[A-Za-z0-9_-]+\.css/g, "/_astro/Base.HASH.css");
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
console.log("identical after css hash and line-ending normalize", identical);
console.log("changed", changed.join(", ") || "none");
