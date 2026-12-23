import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractPage, pathToFile } from "./page-extract.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function argValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index >= 0 && process.argv[index + 1]) return process.argv[index + 1];
  return fallback;
}

const distDir = path.resolve(argValue("--dist", path.join(rootDir, "dist")));
const baselineFile = path.resolve(
  argValue("--baseline", path.join(rootDir, "docs", "baseline.json")),
);
const approvedFile = path.resolve(
  argValue(
    "--approved",
    path.join(rootDir, "docs", "approved-differences.json"),
  ),
);

const flagValues = new Set();
for (const flag of ["--dist", "--baseline", "--approved"]) {
  const index = process.argv.indexOf(flag);
  if (index >= 0 && process.argv[index + 1]) flagValues.add(process.argv[index + 1]);
}
const requestedPaths = process.argv
  .slice(2)
  .filter((arg) => !arg.startsWith("--") && !flagValues.has(arg));

function loadJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function approvedIds(approved) {
  return new Set((approved.differences ?? []).map((item) => item.id));
}

function isImageUrl(value) {
  return /\.(avif|gif|jpe?g|png|svg|webp)(\?|#|$)/i.test(value);
}

function isOgShareImage(value) {
  try {
    const url = new URL(value, "https://www.ggappraisals.com");
    return url.pathname === "/og" || url.pathname.startsWith("/og/");
  } catch {
    return /(?:^|\/)og\//.test(String(value));
  }
}

function stripImageFilename(value) {
  try {
    const url = new URL(value, "https://www.ggappraisals.com");
    const parts = url.pathname.split("/");
    parts[parts.length - 1] = "*";
    return `${url.origin}${parts.join("/")}`;
  } catch {
    return value.replace(/[^/]+$/, "*");
  }
}

function collapseAdjacentDuplicates(links) {
  const out = [];
  for (const link of links) {
    if (out[out.length - 1] !== link) out.push(link);
  }
  return out;
}

function rewriteTrendsLinks(links) {
  return collapseAdjacentDuplicates(
    links.map((href) =>
      href === "/trends-analysis" || href.startsWith("/trends-analysis?")
        ? href.replace("/trends-analysis", "/market-insights")
        : href,
    ),
  );
}

function pageTitleFromBaseline(page) {
  const h1 = page.headings.find((heading) => heading.level === 1);
  if (h1?.text) return h1.text;
  return page.title.replace(/\s*\|\s*GG Appraisals\s*$/i, "").trim();
}

function placeholderForPath(pagePath) {
  if (pagePath.startsWith("/articles/")) return "Article";
  if (pagePath.startsWith("/faq/")) return "FAQ Answer";
  if (pagePath.startsWith("/blog/")) return "Blog Post";
  return "";
}

function replaceFirstPlaceholder(text, placeholder, realTitle) {
  if (!placeholder || !realTitle) return text;
  const escaped = placeholder.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`\\b${escaped}\\b`), realTitle);
}

function stripMobileMenu(html) {
  return html.replace(
    /<div\b[^>]*\bid=["']mobile-menu["'][^>]*>[\s\S]*?<\/nav>\s*<\/div>/i,
    "",
  );
}

function removeFooterTrendsLink(links) {
  const next = [...links];
  for (let index = next.length - 1; index >= 0; index -= 1) {
    const href = next[index];
    if (href === "/trends-analysis" || href.startsWith("/trends-analysis?")) {
      next.splice(index, 1);
      break;
    }
  }
  return next;
}

function articleOgName(value) {
  try {
    const url = new URL(value, "https://www.ggappraisals.com");
    const file = url.pathname.split("/").pop() ?? "";
    if (url.pathname.startsWith("/_astro/")) {
      const parts = file.split(".");
      if (parts.length >= 3) return parts.slice(0, -2).join(".");
    }
    if (url.pathname.startsWith("/assets/")) {
      const match = file.match(/^(.*)-[A-Za-z0-9_-]+(\.[^.]+)$/);
      if (match) return match[1];
    }
    return file;
  } catch {
    return value;
  }
}

function articleOgImagesMatch(expected, actual) {
  try {
    const oldUrl = new URL(expected, "https://www.ggappraisals.com");
    const newUrl = new URL(actual, "https://www.ggappraisals.com");
    return (
      oldUrl.pathname.startsWith("/assets/") &&
      newUrl.pathname.startsWith("/_astro/") &&
      articleOgName(expected) === articleOgName(actual)
    );
  } catch {
    return false;
  }
}

function isAllowedArticleShareLink(href, pagePath) {
  const pageUrl = `https://www.ggappraisals.com${pagePath}`;
  const decoded = decodeURIComponent(href);
  if (!decoded.includes(pageUrl)) return false;
  return (
    href.startsWith("https://www.facebook.com/sharer/sharer.php?") ||
    href.startsWith("https://twitter.com/intent/tweet?") ||
    href.startsWith("https://www.linkedin.com/sharing/share-offsite/?") ||
    href.startsWith("https://www.reddit.com/submit?") ||
    href.startsWith("https://pinterest.com/pin/create/button/?") ||
    href.startsWith("https://wa.me/?")
  );
}

function applyApprovedToBaseline(page, ids) {
  const next = structuredClone(page);

  if (ids.has("footer-trends-link-removed")) {
    next.internalLinks = removeFooterTrendsLink(next.internalLinks);
  }

  if (ids.has("trends-analysis-links")) {
    next.internalLinks = rewriteTrendsLinks(next.internalLinks);
  }

  if (
    ids.has("asset-filenames") &&
    next.ogImage &&
    isImageUrl(next.ogImage) &&
    !isOgShareImage(next.ogImage) &&
    !(ids.has("article-og-image-astro") && page.path.startsWith("/articles/"))
  ) {
    next.ogImage = stripImageFilename(next.ogImage);
  }

  if (ids.has("breadcrumb-real-titles")) {
    const placeholder = placeholderForPath(next.path);
    const realTitle = pageTitleFromBaseline(page);
    if (placeholder) {
      next.headings = next.headings.map((heading) => ({
        ...heading,
        text: replaceFirstPlaceholder(heading.text, placeholder, realTitle),
      }));
      next.mainText = replaceFirstPlaceholder(
        next.mainText,
        placeholder,
        realTitle,
      );
    }
  }

  return next;
}

function applyApprovedToCandidate(page, ids) {
  const next = structuredClone(page);
  if (ids.has("trends-analysis-links")) {
    next.internalLinks = rewriteTrendsLinks(next.internalLinks);
  }
  if (
    ids.has("article-share-links") &&
    page.path.startsWith("/articles/")
  ) {
    next.externalLinks = next.externalLinks.filter(
      (href) => !isAllowedArticleShareLink(href, page.path),
    );
  }
  if (ids.has("blog-share-links") && page.path.startsWith("/blog/")) {
    next.externalLinks = next.externalLinks.filter(
      (href) => !isAllowedArticleShareLink(href, page.path),
    );
  }
  if (
    ids.has("asset-filenames") &&
    next.ogImage &&
    isImageUrl(next.ogImage) &&
    !isOgShareImage(next.ogImage) &&
    !(ids.has("article-og-image-astro") && page.path.startsWith("/articles/"))
  ) {
    next.ogImage = stripImageFilename(next.ogImage);
  }
  return next;
}

function same(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function diffField(name, expected, actual) {
  if (same(expected, actual)) return null;
  return { field: name, expected, actual };
}

const COMPARE_FIELDS = [
  "title",
  "description",
  "canonical",
  "ogImage",
  "headings",
  "internalLinks",
  "externalLinks",
  "jsonLdTypes",
  "mainText",
];

function compareRaw(baselinePage, candidatePage) {
  const diffs = [];
  for (const field of COMPARE_FIELDS) {
    const diff = diffField(field, baselinePage[field], candidatePage[field]);
    if (diff) diffs.push(diff);
  }
  return diffs;
}

function comparePages(baselinePage, candidatePage, ids) {
  const rawDiffs = compareRaw(baselinePage, candidatePage);
  if (rawDiffs.length === 0) return [];

  const expected = applyApprovedToBaseline(baselinePage, ids);
  const actual = applyApprovedToCandidate(candidatePage, ids);
  const diffs = [];

  for (const field of COMPARE_FIELDS) {
    if (
      field === "ogImage" &&
      ids.has("article-og-image-astro") &&
      baselinePage.path.startsWith("/articles/") &&
      articleOgImagesMatch(expected.ogImage, actual.ogImage)
    ) {
      continue;
    }
    const diff = diffField(field, expected[field], actual[field]);
    if (diff) diffs.push(diff);
  }
  return diffs;
}

function exactPageFieldRules(approved, pagePath) {
  return (approved.differences ?? []).filter(
    (item) =>
      item.path === pagePath &&
      typeof item.field === "string" &&
      item.field.length > 0 &&
      Object.prototype.hasOwnProperty.call(item, "old") &&
      Object.prototype.hasOwnProperty.call(item, "new"),
  );
}

function applyExactPageFieldApprovals(pagePath, diffs, approved) {
  const rules = exactPageFieldRules(approved, pagePath);
  if (rules.length === 0) return diffs;
  return diffs.filter((diff) => {
    const rule = rules.find((item) => item.field === diff.field);
    if (!rule) return true;
    return !(same(diff.expected, rule.old) && same(diff.actual, rule.new));
  });
}

function formatValue(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  if (text.length <= 240) return text;
  return `${text.slice(0, 240)}…`;
}

if (!fs.existsSync(baselineFile)) {
  console.error(`Missing baseline: ${baselineFile}`);
  process.exit(1);
}
if (!fs.existsSync(approvedFile)) {
  console.error(`Missing approved differences: ${approvedFile}`);
  process.exit(1);
}
if (!fs.existsSync(distDir)) {
  console.error(`Missing dist folder: ${distDir}`);
  process.exit(1);
}

const baseline = loadJson(baselineFile);
const approved = loadJson(approvedFile);
const ids = approvedIds(approved);
const baselineByPath = new Map(baseline.pages.map((page) => [page.path, page]));

let paths = requestedPaths.map((item) => (item === "index" ? "/" : item));
if (paths.length === 0) paths = baseline.pages.map((page) => page.path);

const rows = [];
let failed = 0;

for (const pagePath of paths) {
  const baselinePage = baselineByPath.get(pagePath);
  if (!baselinePage) {
    rows.push({
      path: pagePath,
      result: "FAIL",
      diffs: [{ field: "path", expected: "present in baseline", actual: "missing" }],
    });
    failed += 1;
    continue;
  }

  const file = pathToFile(distDir, pagePath);
  if (!fs.existsSync(file)) {
    rows.push({
      path: pagePath,
      result: "FAIL",
      diffs: [{ field: "file", expected: file, actual: "missing" }],
    });
    failed += 1;
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  const candidateHtml = ids.has("mobile-menu-links-always-present")
    ? stripMobileMenu(html)
    : html;
  const candidate = extractPage(candidateHtml, pagePath);
  const diffs = applyExactPageFieldApprovals(
    pagePath,
    comparePages(baselinePage, candidate, ids),
    approved,
  );
  if (diffs.length === 0) {
    rows.push({ path: pagePath, result: "PASS", diffs: [] });
  } else {
    rows.push({ path: pagePath, result: "FAIL", diffs });
    failed += 1;
  }
}

const pathWidth = Math.max(4, ...rows.map((row) => row.path.length));
console.log(`${"PATH".padEnd(pathWidth)}  RESULT`);
console.log(`${"-".repeat(pathWidth)}  ------`);
for (const row of rows) {
  console.log(`${row.path.padEnd(pathWidth)}  ${row.result}`);
  for (const diff of row.diffs) {
    console.log(`  ${diff.field}`);
    console.log(`    expected: ${formatValue(diff.expected)}`);
    console.log(`    actual:   ${formatValue(diff.actual)}`);
  }
}

console.log("");
console.log(`Checked ${rows.length} pages. Passed ${rows.length - failed}. Failed ${failed}.`);
process.exit(failed > 0 ? 1 : 0);
