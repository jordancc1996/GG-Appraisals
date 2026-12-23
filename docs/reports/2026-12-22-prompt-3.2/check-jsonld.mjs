import fs from "node:fs";

function schemas(file) {
  const html = fs.readFileSync(file, "utf8");
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]),
  );
}

const faq = schemas("dist/faq.html");
const faqDetail = schemas("dist/faq/how-long-does-residential-appraisal-take.html");
const blogs = schemas("dist/blogs.html");
const blog2 = schemas("dist/blog/2.html");

console.log("faq types", faq.map((item) => item["@type"]));
console.log("faq questions", faq.find((item) => item["@type"] === "FAQPage")?.mainEntity?.length);
console.log("faqDetail types", faqDetail.map((item) => item["@type"]));
console.log("blogs types", blogs.map((item) => item["@type"]));
const posting = blog2.find((item) => item["@type"] === "BlogPosting");
console.log("blog2 types", blog2.map((item) => item["@type"]));
console.log("blog2 posting", JSON.stringify(posting, null, 2));
console.log(
  "share urls",
  [...fs.readFileSync("dist/blog/2.html", "utf8").matchAll(/href="(https:\/\/(?:www\.facebook|twitter|www\.linkedin|www\.reddit|pinterest|wa\.me)[^"]+)"/g)].map(
    (match) => match[1],
  ),
);
console.log(
  "sentence",
  fs.readFileSync("dist/blog/2.html", "utf8").includes("See our <a href=\"/market-insights\""),
);
console.log(
  "featured panel",
  fs.readFileSync("dist/blogs.html", "utf8").includes('class="relative h-96 lg:h-auto bg-muted" aria-hidden="true"'),
);
