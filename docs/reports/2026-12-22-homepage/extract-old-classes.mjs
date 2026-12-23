import fs from "node:fs";

const html = fs.readFileSync(
  "C:/Users/jorda/AppData/Local/Temp/gg-cred-craft-baseline/dist/index.html",
  "utf8",
);

const needles = [
  "Comprehensive appraisal services for residential",
  "shadow-elegant hover:shadow-xl",
  "w-16 h-16 bg-primary/10",
  "hero-background.mp4",
];

for (const needle of needles) {
  const index = html.indexOf(needle);
  console.log("\n===", needle, "at", index, "===");
  if (index >= 0) console.log(html.slice(Math.max(0, index - 280), index + needle.length + 80));
}
