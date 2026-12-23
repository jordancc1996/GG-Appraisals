import fs from "node:fs";

const approvedPath = "docs/approved-differences.json";
const approved = JSON.parse(fs.readFileSync(approvedPath, "utf8"));
const diffs = JSON.parse(
  fs.readFileSync("docs/reports/2026-12-22-prompt-3.2/parity-diffs.json", "utf8"),
);

const existing = new Set(approved.differences.map((item) => item.id));

function slugId(pagePath, field) {
  return `${pagePath.replace(/^\//, "").replaceAll("/", "-")}-${field}`;
}

for (const page of diffs) {
  for (const diff of page.diffs) {
    const id = slugId(page.path, diff.field);
    if (existing.has(id)) continue;
    let summary = "";
    if (page.path.startsWith("/faq/") && diff.field === "description") {
      summary = `The ${page.path} meta description is a complete sentence of ${diff.new.length} characters. The old description was cut at 155 characters.`;
    } else if (page.path === "/blogs") {
      summary =
        "On /blogs, the Trends & Analysis related card is replaced with an FAQ card. Old heading: \"Trends & Analysis\". Old description: \"Expert analysis of market trends and economic indicators affecting property values.\" Old link: /trends-analysis. New heading: \"FAQ\". New text: \"Frequently asked questions about property appraisals and our services.\" New link: /faq.";
    } else if (page.path.startsWith("/blog/")) {
      summary =
        "On this blog post, the Trends & Analysis related card is replaced with an FAQ card, and the sentence \"See our Market Insights and Trends & Analysis for additional context.\" becomes \"See our Market Insights for additional context.\" Old card heading: \"Trends & Analysis\". Old card description: \"Expert analysis of market trends and economic indicators affecting values.\" New card heading: \"FAQ\". New card text: \"Frequently asked questions about property appraisals and our services.\" New card link: /faq.";
    }
    approved.differences.push({
      id,
      path: page.path,
      field: diff.field,
      old: diff.old,
      new: diff.new,
      summary,
    });
    existing.add(id);
  }
}

fs.writeFileSync(approvedPath, `${JSON.stringify(approved, null, 2)}\n`);
console.log("approved differences:", approved.differences.length);
