import fs from "node:fs";

for (const file of [
  "dist/education/choose-market-part-1.html",
  "dist/education/choose-market-part-2.html",
]) {
  const html = fs.readFileSync(file, "utf8");
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map(
    (match) => JSON.parse(match[1]),
  );
  const article = blocks.find((item) => item["@type"] === "Article");
  console.log(file);
  console.log(
    JSON.stringify(
      {
        type: article["@type"],
        headline: article.headline,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
      },
      null,
      2,
    ),
  );
}
