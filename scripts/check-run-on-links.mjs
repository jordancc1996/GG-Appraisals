import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const hits = [];
for (const file of walk("dist")) {
  const html = fs.readFileSync(file, "utf8");
  const patterns = [
    { name: "link-then-word", re: /<\/a>([A-Za-z0-9])/g },
    { name: "word-then-link", re: /([A-Za-z0-9])<a\b/g },
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.re.exec(html))) {
      const start = Math.max(0, match.index - 80);
      const snippet = html.slice(start, match.index + 48).replace(/\s+/g, " ");
      hits.push(`${path.relative("dist", file)} :: ${pattern.name} :: ${snippet}`);
    }
  }
}

console.log("htmlPages", walk("dist").length);
console.log("runOnLinkCount", hits.length);
for (const hit of hits) console.log(hit);
if (hits.length) process.exit(1);
