const listingUrl = "http://127.0.0.1:4322/education";
const listingRes = await fetch(listingUrl);
const listingHtml = await listingRes.text();
console.log("LISTING", listingRes.status, listingUrl);

const hrefs = [...listingHtml.matchAll(/href="(\/education\/[^"]+)"/g)].map((m) => m[1]);
const unique = [...new Set(hrefs)];
console.log("UNIQUE LISTING LINKS", unique.length);

for (const href of unique) {
  const res = await fetch(`http://127.0.0.1:4322${href}`);
  console.log(res.status, href);
}

const related = [...listingHtml.matchAll(/Continue Learning[\s\S]*?<\/section>/)];
if (related[0]) {
  const relatedHrefs = [...related[0][0].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  console.log("CONTINUE LEARNING HREFS", relatedHrefs.join(" "));
}
