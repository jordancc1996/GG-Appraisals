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

const mainFiles = walk(mainDist).sort();
const branchFiles = walk(branchDist).sort();
console.log("main html", mainFiles.length, "branch html", branchFiles.length);
console.log("sample", mainFiles.slice(0, 5).join(", "));

const identical = [];
const changed = [];
for (const file of mainFiles) {
  const a = fs.readFileSync(path.join(mainDist, file));
  const bPath = path.join(branchDist, file);
  if (!fs.existsSync(bPath)) {
    changed.push({ file, reason: "missing on branch" });
    continue;
  }
  const b = fs.readFileSync(bPath);
  if (a.equals(b)) identical.push(file);
  else changed.push({ file, reason: "bytes differ", mainBytes: a.length, branchBytes: b.length });
}

console.log("identical", identical.length);
console.log("changed", changed.length);
for (const item of changed) console.log(JSON.stringify(item));
console.log("identical files:");
for (const file of identical) console.log(file);
