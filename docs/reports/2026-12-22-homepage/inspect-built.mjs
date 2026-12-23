import fs from "node:fs";

const html = fs.readFileSync("dist/index.html", "utf8");
const checks = {
  title: html.includes("<title>Residential Property Appraisals PA | GG Appraisals</title>"),
  noindex: html.includes("noindex"),
  canonical: html.includes('rel="canonical" href="https://www.ggappraisals.com/"'),
  preloadPoster: html.includes('rel="preload" as="image" href="/hero-background-poster.webp"'),
  preloadVideo: /rel="preload"[^>]*hero-background\.mp4/.test(html),
  poster: html.includes('src="/hero-background-poster.webp"'),
  video: html.includes('src="/hero-background.mp4"'),
  webpage: html.includes('"@type":"WebPage"') || html.includes('"@type": "WebPage"'),
  trends: html.includes("/trends-analysis") || html.includes("Trends & Analysis"),
  reduceMotionCss: html.includes("prefers-reduced-motion"),
};
console.log(JSON.stringify(checks, null, 2));

const faq = html.indexOf(">FAQ</h3>");
console.log("FAQ ICON SLICE");
console.log(html.slice(Math.max(0, faq - 450), faq));
