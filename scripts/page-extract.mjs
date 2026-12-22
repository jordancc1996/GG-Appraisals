import fs from "node:fs";
import path from "node:path";

const SITE_HOSTS = new Set(["www.ggappraisals.com", "ggappraisals.com"]);

export function decodeEntities(input) {
  return String(input)
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(Number.parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec) =>
      String.fromCodePoint(Number.parseInt(dec, 10)),
    );
}

export function normalizeWhitespace(input) {
  return decodeEntities(input).replace(/\s+/g, " ").trim();
}

export function stripTags(html) {
  return String(html)
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
}

function attr(tag, name) {
  const match = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"),
  );
  if (!match) return "";
  return decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
}

function firstMatch(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1] : "";
}

export function fileToPath(distDir, filePath) {
  const relative = path.relative(distDir, filePath).replaceAll("\\", "/");
  if (relative === "index.html") return "/";
  return `/${relative.replace(/\.html$/i, "")}`;
}

export function pathToFile(distDir, pagePath) {
  if (pagePath === "/") return path.join(distDir, "index.html");
  const trimmed = pagePath.replace(/\/+$/, "").replace(/^\//, "");
  return path.join(distDir, `${trimmed}.html`);
}

export function classifyPage(pagePath) {
  if (pagePath.startsWith("/articles/")) return "articles";
  if (pagePath.startsWith("/blog/")) return "blog";
  if (pagePath.startsWith("/faq/")) return "faq";
  if (pagePath.startsWith("/education/")) return "education";
  return "main";
}

function collectJsonLdTypes(node, types) {
  if (node == null) return;
  if (Array.isArray(node)) {
    for (const item of node) collectJsonLdTypes(item, types);
    return;
  }
  if (typeof node !== "object") return;
  if (node["@type"]) {
    const value = node["@type"];
    if (Array.isArray(value)) types.push(...value.map(String));
    else types.push(String(value));
  }
  if (Array.isArray(node["@graph"])) {
    collectJsonLdTypes(node["@graph"], types);
  }
}

function isInternalHref(href) {
  if (!href) return false;
  if (href.startsWith("/") && !href.startsWith("//")) return true;
  if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return false;
  }
  try {
    const url = new URL(href, "https://www.ggappraisals.com");
    return SITE_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

function normalizeInternalHref(href) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return href.split("#")[0] || "/";
  }
  try {
    const url = new URL(href, "https://www.ggappraisals.com");
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    return `${pathname}${url.search}`;
  } catch {
    return href;
  }
}

export function extractPage(html, pagePath) {
  const title = normalizeWhitespace(
    firstMatch(html, /<title\b[^>]*>([\s\S]*?)<\/title>/i),
  );

  const descriptionTag =
    html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/i)?.[0] ??
    html.match(/<meta\b[^>]*\bcontent=["'][^"']*["'][^>]*\bname=["']description["'][^>]*>/i)?.[0] ??
    "";
  const description = descriptionTag ? attr(descriptionTag, "content") : "";

  const canonicalTag =
    html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0] ??
    html.match(/<link\b[^>]*\bhref=["'][^"']*["'][^>]*\brel=["']canonical["'][^>]*>/i)?.[0] ??
    "";
  const canonical = canonicalTag ? attr(canonicalTag, "href") : "";

  const ogImageTag =
    html.match(/<meta\b[^>]*\bproperty=["']og:image["'][^>]*>/i)?.[0] ??
    html.match(/<meta\b[^>]*\bcontent=["'][^"']*["'][^>]*\bproperty=["']og:image["'][^>]*>/i)?.[0] ??
    "";
  const ogImage = ogImageTag ? attr(ogImageTag, "content") : "";

  const headings = [];
  const headingRe = /<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi;
  let headingMatch;
  while ((headingMatch = headingRe.exec(html))) {
    headings.push({
      level: Number(headingMatch[1]),
      text: normalizeWhitespace(stripTags(headingMatch[2])),
    });
  }

  const internalLinks = [];
  const externalLinks = [];
  const linkRe = /<a\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')[^>]*>/gi;
  let linkMatch;
  while ((linkMatch = linkRe.exec(html))) {
    const href = decodeEntities(linkMatch[2] ?? linkMatch[3] ?? "").trim();
    if (!href || href.startsWith("javascript:")) continue;
    if (isInternalHref(href)) internalLinks.push(normalizeInternalHref(href));
    else externalLinks.push(href);
  }

  const jsonLdTypes = [];
  const jsonLdRe =
    /<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let jsonLdMatch;
  while ((jsonLdMatch = jsonLdRe.exec(html))) {
    const raw = jsonLdMatch[1].trim();
    if (!raw) continue;
    try {
      collectJsonLdTypes(JSON.parse(raw), jsonLdTypes);
    } catch {
      jsonLdTypes.push("INVALID_JSON");
    }
  }

  const mainHtml = firstMatch(html, /<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const mainText = normalizeWhitespace(stripTags(mainHtml));

  return {
    path: pagePath,
    title,
    description,
    canonical,
    ogImage,
    headings,
    internalLinks,
    externalLinks,
    jsonLdTypes,
    mainText,
  };
}

export function listHtmlFiles(distDir) {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === "server") continue;
        walk(full);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        files.push(full);
      }
    }
  }
  walk(distDir);
  return files.sort((a, b) => a.localeCompare(b));
}

export function extractDist(distDir, { skipFiles = ["trends-analysis.html"] } = {}) {
  const pages = [];
  for (const file of listHtmlFiles(distDir)) {
    if (skipFiles.includes(path.basename(file))) continue;
    const html = fs.readFileSync(file, "utf8");
    pages.push(extractPage(html, fileToPath(distDir, file)));
  }
  pages.sort((a, b) => a.path.localeCompare(b.path));
  return pages;
}
