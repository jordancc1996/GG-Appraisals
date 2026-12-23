import fs from "node:fs";

const html = fs.readFileSync(
  "C:/Users/jorda/AppData/Local/Temp/gg-cred-craft-baseline/dist/index.html",
  "utf8",
);
const matches = [...html.matchAll(/<(a|button)\b[^>]*btn-luxury[^>]*>[\s\S]*?<\/\1>/g)];
console.log("count", matches.length);
for (const match of matches) {
  console.log(match[0].replace(/\s+/g, " ").slice(0, 450));
}
