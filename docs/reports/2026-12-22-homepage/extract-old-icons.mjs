import fs from "node:fs";

const html = fs.readFileSync(
  "C:/Users/jorda/AppData/Local/Temp/gg-cred-craft-baseline/dist/index.html",
  "utf8",
);

for (const needle of ["Fast Turnaround", "Accurate", "Trends & Analysis", "FAQ</h3>"]) {
  const index = html.indexOf(needle);
  console.log("\n===", needle, "===");
  console.log(html.slice(Math.max(0, index - 500), index + 40));
}
