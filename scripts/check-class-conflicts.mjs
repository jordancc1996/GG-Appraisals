import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.resolve(process.argv[2] || path.join(rootDir, "dist"));

const FONT_SIZES = new Set([
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const SHADOWS = new Set([
  "shadow",
  "shadow-sm",
  "shadow-md",
  "shadow-lg",
  "shadow-xl",
  "shadow-2xl",
  "shadow-inner",
  "shadow-none",
]);

const CUSTOM_SHADOWS = new Set(["shadow-elegant", "shadow-subtle", "shadow-luxury"]);

const ROUNDING = /^(rounded)(?:-(none|sm|md|lg|xl|2xl|3xl|full|\[.+\]))?$/;
const ROUNDING_SIDE =
  /^(rounded-(?:s|e|t|r|b|l|ss|se|ee|es|tl|tr|br|bl))(?:-(none|sm|md|lg|xl|2xl|3xl|full|\[.+\]))?$/;

const HEIGHT = /^(h-(?:auto|full|screen|svh|lvh|dvh|min|max|fit|px|\d+(?:\.\d+)?|\[.+\]))$/;
const MIN_HEIGHT =
  /^(min-h-(?:full|screen|svh|lvh|dvh|min|max|fit|px|\d+(?:\.\d+)?|\[.+\]))$/;

const PADDING = /^(p|px|py|pt|pr|pb|pl|ps|pe)-(.+)$/;

const BG_NOT_COLOR = /^(?:bg-(?:cover|center|no-repeat|repeat|repeat-x|repeat-y|repeat-round|repeat-space|fixed|local|scroll|auto|contain|bottom|top|left|right|left-top|left-bottom|right-top|right-bottom|none)|bg-clip-|bg-origin-|bg-gradient-|bg-blend-|bg-\[url\()/;

function walkHtml(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function splitVariant(token) {
  const parts = [];
  let current = "";
  let depth = 0;
  for (const char of token) {
    if (char === "[" || char === "(") depth += 1;
    if (char === "]" || char === ")") depth = Math.max(0, depth - 1);
    if (char === ":" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += char;
  }
  parts.push(current);
  const utility = parts.pop() ?? "";
  return { variant: parts.join(":"), utility };
}

function paddingGroup(utility) {
  const match = utility.match(PADDING);
  if (!match) return null;
  return match[1];
}

function backgroundColorGroup(utility) {
  if (!utility.startsWith("bg-")) return null;
  if (BG_NOT_COLOR.test(utility)) return null;
  return "bg-color";
}

function classify(utility) {
  if (FONT_SIZES.has(utility) || /^text-\[(?:length:)?[^\]]+\]$/.test(utility)) {
    if (/^text-\[(?:color:|#|rgb|hsl|hwb|lab|lch|oklab|oklch)/.test(utility)) {
      return null;
    }
    return "font-size";
  }
  if (HEIGHT.test(utility)) return "height";
  if (MIN_HEIGHT.test(utility)) return "min-height";
  const padding = paddingGroup(utility);
  if (padding) return `padding-${padding}`;
  if (SHADOWS.has(utility)) return "shadow";
  if (CUSTOM_SHADOWS.has(utility)) return "shadow-custom";
  if (ROUNDING.test(utility)) return "rounding";
  const roundingSide = utility.match(ROUNDING_SIDE);
  if (roundingSide) return roundingSide[1];
  return backgroundColorGroup(utility);
}

function conflictsInClassList(classValue) {
  const tokens = classValue.split(/\s+/).filter(Boolean);
  const seen = new Map();
  const conflicts = [];

  for (const token of tokens) {
    const { variant, utility } = splitVariant(token);
    const group = classify(utility);
    if (!group) continue;
    const key = `${variant}||${group}`;
    const previous = seen.get(key);
    if (previous && previous !== token) {
      conflicts.push({
        group,
        variant: variant || "(none)",
        first: previous,
        second: token,
      });
    } else if (!previous) {
      seen.set(key, token);
    }
  }

  return conflicts;
}

if (!fs.existsSync(distDir)) {
  console.error(`Missing dist folder: ${distDir}`);
  process.exit(1);
}

const files = walkHtml(distDir).sort();
const findings = [];

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(rootDir, file).replaceAll("\\", "/");
  const re = /\bclass\s*=\s*("([^"]*)"|'([^']*)')/gi;
  let match;
  let index = 0;
  while ((match = re.exec(html))) {
    index += 1;
    const classValue = match[2] ?? match[3] ?? "";
    const conflicts = conflictsInClassList(classValue);
    for (const conflict of conflicts) {
      findings.push({
        file: rel,
        index,
        classValue,
        ...conflict,
      });
    }
  }
}

console.log(`pages ${files.length}`);
console.log(`conflicts ${findings.length}`);
for (const finding of findings) {
  console.log(
    `${finding.file} #${finding.index} ${finding.group} ${finding.variant}: ${finding.first} + ${finding.second}`,
  );
  console.log(`  class="${finding.classValue}"`);
}

if (findings.length > 0) process.exit(1);
