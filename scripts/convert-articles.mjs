/**
 * One-time conversion of the 8 articles in ../gg-cred-craft/src/pages/BlogPost.tsx
 * into src/content/articles/[slug].md. The old repo is read only.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const oldRoot = path.resolve(rootDir, "..", "gg-cred-craft");
const blogPostFile = path.join(oldRoot, "src", "pages", "BlogPost.tsx");
const articlesFile = path.join(oldRoot, "src", "pages", "Articles.tsx");
const outDir = path.join(rootDir, "src", "content", "articles");

const KEEP_HTML =
  /article-content-heloc|lead-text|pros-list|cons-list|pro-icon|con-icon|formula-box|author-bio|inline-link|target="_blank"/;

const DESCRIPTIONS = {
  "understanding-property-valuations-in-pennsylvania":
    "Learn how residential properties are valued in Pennsylvania, including sales comparisons, location, condition, taxes, and current market conditions.",
  "when-do-you-need-a-home-appraisal":
    "A professional home appraisal gives an objective market value for purchases, refinancing, tax appeals, divorce, estates, and other legal needs.",
  "the-appraisal-process-what-to-expect":
    "See what happens during a residential appraisal in Pennsylvania, from the first contact and inspection to analysis and final report delivery.",
  "common-appraisal-myths-debunked":
    "Separate fact from fiction about property appraisals, including assessed value, online estimates, remodeling costs, and what affects home value.",
  "preparing-your-home-for-an-appraisal":
    "Simple steps to prepare a home for a professional appraisal inspection, from timing and access to documents, repairs, and what the appraiser sees.",
  "how-location-impacts-property-value":
    "See how location affects Pennsylvania property values, including school districts, neighborhood conditions, amenities, and access to jobs and transit.",
  "getting-heloc-with-bad-credit":
    "Learn the requirements, strategies, and alternatives for getting a HELOC with bad credit, including equity, debt-to-income ratio, and home value.",
  "everything-you-need-to-know-about-property-taxes":
    "A guide to property taxes, including assessments, exemptions, appeals, and how a professional appraisal can support a request for a lower bill.",
};

const IMAGE_BY_IMPORT = {
  articlePlaceholder: "../../assets/article-placeholder.jpg",
  helocHeroImage: "../../assets/heloc-hero-home.jpg",
  taxAppealsHero: "../../assets/tax-appeals-hero-bg.jpg",
};

function yamlString(value) {
  return JSON.stringify(value);
}

function parseDate(value) {
  const date = new Date(`${value} UTC`);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Could not parse date: ${value}`);
  }
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function stripHtmlIndent(html) {
  return html
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^[ \t]+/, ""))
    .join("\n")
    .trim();
}

function convertInline(html) {
  return html
    .replace(/<strong>([\s\S]*?)<\/strong>/g, "**$1**")
    .replace(/<a href="([^"]+)">([\s\S]*?)<\/a>/g, "[$2]($1)")
    .replace(/<br\s*\/?>/g, "  \n")
    .trim();
}

function findMatchingClose(html, tag, openEnd) {
  const openRe = new RegExp(`<${tag}\\b[^>]*>`, "gi");
  const closeRe = new RegExp(`</${tag}>`, "gi");
  let depth = 1;
  let index = openEnd;
  while (depth > 0 && index < html.length) {
    openRe.lastIndex = index;
    closeRe.lastIndex = index;
    const nextOpen = openRe.exec(html);
    const nextClose = closeRe.exec(html);
    if (!nextClose) {
      throw new Error(`Missing closing </${tag}>`);
    }
    if (nextOpen && nextOpen.index < nextClose.index) {
      depth += 1;
      index = nextOpen.index + nextOpen[0].length;
    } else {
      depth -= 1;
      index = nextClose.index + nextClose[0].length;
      if (depth === 0) return index;
    }
  }
  throw new Error(`Unbalanced <${tag}>`);
}

function extractBlocks(html) {
  const blocks = [];
  let index = 0;
  while (index < html.length) {
    while (index < html.length && /\s/.test(html[index])) index += 1;
    if (index >= html.length) break;
    if (html[index] !== "<") {
      throw new Error(`Unexpected text in article HTML near: ${html.slice(index, index + 40)}`);
    }
    const openMatch = html.slice(index).match(/^<([a-z0-9]+)(\s[^>]*)?>/i);
    if (!openMatch) {
      throw new Error(`Could not read tag near: ${html.slice(index, index + 40)}`);
    }
    const tag = openMatch[1].toLowerCase();
    const openEnd = index + openMatch[0].length;
    const closeEnd = findMatchingClose(html, tag, openEnd);
    blocks.push(html.slice(index, closeEnd));
    index = closeEnd;
  }
  return blocks;
}

function convertList(block, ordered) {
  const items = [];
  const itemRe = /<li\b[^>]*>([\s\S]*?)<\/li>/gi;
  let match;
  while ((match = itemRe.exec(block))) {
    items.push(convertInline(match[1]));
  }
  return items
    .map((item, i) => (ordered ? `${i + 1}. ${item}` : `- ${item}`))
    .join("\n");
}

function convertBlock(block) {
  if (KEEP_HTML.test(block)) {
    return stripHtmlIndent(block);
  }

  const heading = block.match(/^<(h[1-6])\b[^>]*>([\s\S]*)<\/\1>$/i);
  if (heading) {
    const level = Number(heading[1][1]);
    return `${"#".repeat(level)} ${convertInline(heading[2])}`;
  }

  if (/^<p\b/i.test(block)) {
    const inner = block.replace(/^<p\b[^>]*>/i, "").replace(/<\/p>$/i, "");
    return convertInline(inner);
  }

  if (/^<ul\b/i.test(block)) return convertList(block, false);
  if (/^<ol\b/i.test(block)) return convertList(block, true);

  return stripHtmlIndent(block);
}

function htmlToMarkdown(html) {
  const cleaned = html.trim();
  if (KEEP_HTML.test(cleaned) && /^<div\b[^>]*article-content-heloc/i.test(cleaned)) {
    return `${stripHtmlIndent(cleaned)}\n`;
  }

  const blocks = extractBlocks(cleaned).map(convertBlock);
  return `${blocks.join("\n\n")}\n`;
}

function extractQuoted(source, key) {
  const match = source.match(new RegExp(`${key}:\\s*"([^"]*)"`));
  return match ? match[1] : "";
}

function parseListing(source) {
  const articles = [];
  const blockRe = /\{\s*id:\s*(\d+),[\s\S]*?imageUrl:\s*([A-Za-z0-9_]+)[\s\S]*?\}/g;
  let match;
  while ((match = blockRe.exec(source))) {
    const block = match[0];
    articles.push({
      order: Number(match[1]),
      slug: extractQuoted(block, "slug"),
      listTitle: extractQuoted(block, "title"),
      excerpt: extractQuoted(block, "excerpt"),
      date: extractQuoted(block, "date"),
      category: extractQuoted(block, "category"),
      readTime: extractQuoted(block, "readTime"),
    });
  }
  return articles;
}

function parseBlogPosts(source) {
  const posts = [];
  const postRe =
    /"(\d+)":\s*\{[\s\S]*?slug:\s*"([^"]+)"[\s\S]*?title:\s*"([^"]+)"[\s\S]*?date:\s*"([^"]+)"[\s\S]*?readTime:\s*"([^"]+)"[\s\S]*?author:\s*"([^"]+)"[\s\S]*?category:\s*"([^"]+)"[\s\S]*?image:\s*([A-Za-z0-9_]+)[\s\S]*?content:\s*`([\s\S]*?)`\s*\}/g;
  let match;
  while ((match = postRe.exec(source))) {
    posts.push({
      order: Number(match[1]),
      slug: match[2],
      title: match[3],
      date: match[4],
      readTime: match[5],
      author: match[6],
      category: match[7],
      imageImport: match[8],
      content: match[9],
    });
  }
  return posts;
}

function assertNoIndentedHtml(markdown, slug) {
  for (const [index, line] of markdown.split(/\r?\n/).entries()) {
    if (/^[ \t]+</.test(line)) {
      throw new Error(`${slug}: HTML line ${index + 1} still has leading spaces`);
    }
  }
}

const listing = parseListing(fs.readFileSync(articlesFile, "utf8"));
const posts = parseBlogPosts(fs.readFileSync(blogPostFile, "utf8"));

if (listing.length !== 8 || posts.length !== 8) {
  throw new Error(`Expected 8 listing cards and 8 posts, got ${listing.length} and ${posts.length}`);
}

fs.mkdirSync(outDir, { recursive: true });

for (const post of posts) {
  const card = listing.find((item) => item.slug === post.slug);
  if (!card) throw new Error(`No listing card for ${post.slug}`);

  const description = DESCRIPTIONS[post.slug];
  if (!description) throw new Error(`No description for ${post.slug}`);
  if (description.length < 140 || description.length > 160) {
    throw new Error(`${post.slug} description is ${description.length} characters`);
  }

  const image = IMAGE_BY_IMPORT[post.imageImport];
  if (!image) throw new Error(`Unknown image import ${post.imageImport}`);

  const dateSource =
    post.slug === "getting-heloc-with-bad-credit" ? "November 24, 2025" : post.date;
  const listTitle = card.listTitle !== post.title ? card.listTitle : "";

  const frontmatter = [
    "---",
    `title: ${yamlString(post.title)}`,
    listTitle ? `listTitle: ${yamlString(listTitle)}` : null,
    `excerpt: ${yamlString(card.excerpt)}`,
    `description: ${yamlString(description)}`,
    `date: ${parseDate(dateSource)}`,
    `readTime: ${yamlString(post.readTime)}`,
    `author: ${yamlString(post.author)}`,
    `category: ${yamlString(post.category)}`,
    `image: ${yamlString(image)}`,
    `imageAlt: ${yamlString(post.title)}`,
    `order: ${post.order}`,
    "---",
    "",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const markdown = htmlToMarkdown(post.content);
  assertNoIndentedHtml(markdown, post.slug);

  const outFile = path.join(outDir, `${post.slug}.md`);
  fs.writeFileSync(outFile, `${frontmatter}${markdown}`, "utf8");
  console.log(`Wrote ${path.relative(rootDir, outFile)}`);
}
