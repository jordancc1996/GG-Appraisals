import fs from "node:fs";

const diffs = JSON.parse(
  fs.readFileSync("docs/reports/2026-12-22-prompt-3.2/parity-diffs.json", "utf8"),
);

for (const page of diffs) {
  if (page.diffs.length === 0) continue;
  console.log("\n===", page.path, "===");
  for (const diff of page.diffs) {
    if (diff.field === "description") {
      console.log("description old:", diff.old);
      console.log("description new:", diff.new);
      console.log("oldLen", diff.old.length, "newLen", diff.new.length);
    } else if (diff.field === "headings") {
      const oldH = diff.old.map((h) => `${h.level}:${h.text}`);
      const newH = diff.new.map((h) => `${h.level}:${h.text}`);
      console.log("headings removed:", oldH.filter((h) => !newH.includes(h)));
      console.log("headings added:", newH.filter((h) => !oldH.includes(h)));
    } else if (diff.field === "internalLinks") {
      console.log("old links:", JSON.stringify(diff.old));
      console.log("new links:", JSON.stringify(diff.new));
    } else if (diff.field === "mainText") {
      console.log("old main includes Trends:", diff.old.includes("Trends"));
      console.log("new main includes Trends:", diff.new.includes("Trends"));
      console.log("new main includes FAQ card:", diff.new.includes("Frequently asked questions about property appraisals and our services."));
      const oldIdx = diff.old.indexOf("Trends");
      const newIdx = Math.max(diff.new.indexOf("FAQ"), diff.new.indexOf("See our Market Insights"));
      console.log("old snippet:", diff.old.slice(Math.max(0, oldIdx - 80), oldIdx + 160));
      console.log("new snippet:", diff.new.slice(Math.max(0, newIdx - 80), newIdx + 160));
    }
  }
}
