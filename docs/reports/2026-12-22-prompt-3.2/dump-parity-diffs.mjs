import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractPage, pathToFile } from "../../../scripts/page-extract.mjs";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const distDir = path.join(rootDir, "dist");
const baseline = JSON.parse(fs.readFileSync(path.join(rootDir, "docs/baseline.json"), "utf8"));
const approved = JSON.parse(
  fs.readFileSync(path.join(rootDir, "docs/approved-differences.json"), "utf8"),
);
const ids = new Set((approved.differences ?? []).map((item) => item.id));
const baselineByPath = new Map(baseline.pages.map((page) => [page.path, page]));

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

function applyApprovedToBaseline(page) {
  const next = structuredClone(page);
  if (ids.has("footer-trends-link-removed")) {
    next.internalLinks = removeFooterTrendsLink(next.internalLinks);
  }
  if (ids.has("trends-analysis-links")) {
    next.internalLinks = rewriteTrendsLinks(next.internalLinks);
  }
  if (ids.has("breadcrumb-real-titles")) {
    const placeholder = placeholderForPath(next.path);
    const realTitle = pageTitleFromBaseline(page);
    if (placeholder) {
      next.headings = next.headings.map((heading) => ({
        ...heading,
        text: replaceFirstPlaceholder(heading.text, placeholder, realTitle),
      }));
      next.mainText = replaceFirstPlaceholder(next.mainText, placeholder, realTitle);
    }
  }
  return next;
}

function applyApprovedToCandidate(page) {
  const next = structuredClone(page);
  if (ids.has("trends-analysis-links")) {
    next.internalLinks = rewriteTrendsLinks(next.internalLinks);
  }
  if (ids.has("article-share-links") && page.path.startsWith("/articles/")) {
    next.externalLinks = next.externalLinks.filter(
      (href) => !isAllowedArticleShareLink(href, page.path),
    );
  }
  if (ids.has("blog-share-links") && page.path.startsWith("/blog/")) {
    next.externalLinks = next.externalLinks.filter(
      (href) => !isAllowedArticleShareLink(href, page.path),
    );
  }
  return next;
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

const paths = process.argv.slice(2);
const out = [];
for (const pagePath of paths) {
  const baselinePage = baselineByPath.get(pagePath);
  const html = fs.readFileSync(pathToFile(distDir, pagePath), "utf8");
  const candidateHtml = ids.has("mobile-menu-links-always-present")
    ? stripMobileMenu(html)
    : html;
  const candidate = extractPage(candidateHtml, pagePath);
  const expected = applyApprovedToBaseline(baselinePage);
  const actual = applyApprovedToCandidate(candidate);
  const diffs = [];
  for (const field of COMPARE_FIELDS) {
    if (JSON.stringify(expected[field]) !== JSON.stringify(actual[field])) {
      diffs.push({ field, old: expected[field], new: actual[field] });
    }
  }
  out.push({ path: pagePath, diffs });
}

const outFile = path.join(rootDir, "docs/reports/2026-12-22-prompt-3.2/parity-diffs.json");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(out, null, 2));
for (const page of out) {
  console.log(page.path, page.diffs.map((d) => d.field).join(",") || "PASS");
}
console.log("wrote", outFile);
