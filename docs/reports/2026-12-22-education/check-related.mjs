import fs from "node:fs";

const html = fs.readFileSync("dist/education.html", "utf8");
const start = html.indexOf("Continue Learning");
const slice = html.slice(start, start + 2500);
const hrefs = [...slice.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
console.log("CONTINUE LEARNING HREFS");
for (const href of hrefs) console.log(href);
