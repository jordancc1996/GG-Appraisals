import fs from "node:fs";
import path from "node:path";

const dist = "dist";
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html") && full.replaceAll("\\", "/").includes("education")) {
      files.push(full);
    }
  }
}
walk(dist);
files.sort();

console.log("EDUCATION HTML FILES:", files.length);
let astroCode = 0;
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const has = html.includes("astro-code");
  if (has) astroCode += 1;
  console.log(`${has ? "ASTRO-CODE" : "ok"}  ${file.replaceAll("\\", "/")}`);
}
console.log("ASTRO-CODE COUNT:", astroCode);

const returnPages = [];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  if (html.includes("Return to Education")) {
    returnPages.push(file.replaceAll("\\", "/"));
  }
}
console.log("RETURN TO EDUCATION:");
for (const file of returnPages) console.log(" ", file);

const articlePages = [];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]),
  );
  const types = blocks.map((item) => item["@type"]);
  if (types.includes("Article")) articlePages.push({ file: file.replaceAll("\\", "/"), types });
  console.log("JSONLD", file.replaceAll("\\", "/"), types.join(","));
}
console.log("ARTICLE JSON-LD PAGES:", articlePages.length);

const listing = fs.readFileSync("dist/education.html", "utf8");
const hrefs = [...listing.matchAll(/href="(\/education\/[^"]+)"/g)].map((m) => m[1]);
const unique = [...new Set(hrefs)];
console.log("LISTING EDUCATION HREFS:", unique.length);
for (const href of unique) console.log(" ", href);
