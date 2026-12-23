export const SITE_ORIGIN = "https://www.ggappraisals.com";

export function breadcrumbJsonLd(items: Array<{ label: string; href?: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href && { item: `${SITE_ORIGIN}${item.href}` }),
    })),
  };
}

export function toWwwUrl(input: string): string {
  try {
    if (input.startsWith("http://") || input.startsWith("https://")) {
      const url = new URL(input);
      url.protocol = "https:";
      url.host = "www.ggappraisals.com";
      return url.toString();
    }
  } catch {
    // ignore invalid absolute URLs and fall through to a path join
  }

  const path = input.startsWith("/") ? input : `/${input}`;
  if (path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.replace(/\/$/, "")}`;
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Match the old tailwind-merge result for the class pairs these components use. */
export function mergeTw(base: string, extra?: string): string {
  if (!extra) return base;
  const extraTokens = extra.split(/\s+/).filter(Boolean);
  const extraSet = new Set(extraTokens);
  const kept = base.split(/\s+/).filter((token) => {
    if (!token) return false;
    if (token === "border" && extraSet.has("border-0")) return false;
    if (
      token === "text-foreground" &&
      extraTokens.some((item) => item.startsWith("text-") && item !== "text-foreground")
    ) {
      return false;
    }
    return true;
  });
  return [...kept, ...extraTokens].join(" ");
}
