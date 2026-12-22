import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { classifyPage, extractDist } from "./page-extract.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function argValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index >= 0 && process.argv[index + 1]) return process.argv[index + 1];
  return fallback;
}

const distDir = path.resolve(
  argValue("--dist", process.env.BASELINE_DIST || ""),
);
const outFile = path.resolve(
  argValue("--out", path.join(rootDir, "docs", "baseline.json")),
);

if (!distDir || !fs.existsSync(distDir)) {
  console.error(
    "Usage: node scripts/capture-baseline.mjs --dist <old-site-dist-folder>",
  );
  process.exit(1);
}

const pages = extractDist(distDir);
const counts = {
  main: 0,
  articles: 0,
  blog: 0,
  faq: 0,
  education: 0,
  total: pages.length,
};
for (const page of pages) counts[classifyPage(page.path)] += 1;

const baseline = {
  source: "gg-cred-craft prerendered dist",
  capturedAt: new Date().toISOString(),
  skipped: ["/trends-analysis"],
  counts,
  pages,
};

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(baseline, null, 2)}\n`);

console.log(`Wrote ${pages.length} pages to ${outFile}`);
console.log(
  `Counts: main ${counts.main}, articles ${counts.articles}, blog ${counts.blog}, faq ${counts.faq}, education ${counts.education}, total ${counts.total}`,
);
