import fs from "node:fs";

function luxuryAnchors(html) {
  return [...html.matchAll(/<a\b[^>]*class="[^"]*btn-luxury[^"]*"[^>]*>[\s\S]*?<\/a>/g)].map(
    (match) => match[0].replace(/\s+/g, " ").slice(0, 500),
  );
}

const next = fs.readFileSync("dist/index.html", "utf8");
const old = fs.readFileSync(
  "C:/Users/jorda/AppData/Local/Temp/gg-cred-craft-baseline/dist/index.html",
  "utf8",
);

console.log("NEW LUXURY ANCHORS");
for (const item of luxuryAnchors(next)) console.log(item);
console.log("OLD LUXURY ANCHORS");
for (const item of luxuryAnchors(old)) console.log(item);
