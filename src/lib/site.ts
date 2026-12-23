import { twMerge } from "tailwind-merge";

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
  return twMerge(parts.filter(Boolean).join(" "));
}

/** Match the old tailwind-merge result: the last conflicting class wins. */
export function mergeTw(base: string, extra?: string): string {
  return twMerge(base, extra);
}
