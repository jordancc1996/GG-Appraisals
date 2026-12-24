import { twMerge } from "tailwind-merge";

export const SITE_ORIGIN = "https://www.ggappraisals.com";

export type SocialLink = {
  name:
    | "Google"
    | "Facebook"
    | "Instagram"
    | "LinkedIn"
    | "YouTube"
    | "X"
    | "TikTok"
    | "Medium"
    | "Substack";
  url: string;
};

// Paste a profile link between the quotes. Its icon appears after the next deploy. Leave it empty to hide it.
export const socialLinks: SocialLink[] = [
  { name: "Google", url: "https://www.google.com/maps?cid=3824472934282474500" },
  { name: "Facebook", url: "" },
  { name: "Instagram", url: "" },
  { name: "LinkedIn", url: "" },
  { name: "YouTube", url: "" },
  { name: "X", url: "" },
  { name: "TikTok", url: "" },
  { name: "Medium", url: "" },
  { name: "Substack", url: "" },
];

export function filledSocialLinks(): SocialLink[] {
  assertSocialLinks();
  return socialLinks.filter((link) => link.url.trim() !== "");
}

export function socialSameAs(): string[] {
  return filledSocialLinks().map((link) => link.url.trim());
}

export function twitterHandleFromSocialLinks(): string | null {
  assertSocialLinks();
  const xLink = socialLinks.find((link) => link.name === "X");
  const url = xLink?.url.trim() ?? "";
  if (!url) return null;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`socialLinks: X url is not a valid URL: "${url}"`);
  }

  const handle = parsed.pathname.split("/").filter(Boolean)[0];
  if (!handle) {
    throw new Error(`socialLinks: X url has no handle: "${url}"`);
  }

  return handle.startsWith("@") ? handle : `@${handle}`;
}

export function assertSocialLinks(): void {
  for (const link of socialLinks) {
    const url = link.url.trim();
    if (!url) continue;
    if (!url.startsWith("https://")) {
      throw new Error(
        `socialLinks: ${link.name} url must start with https://. Leave it empty to hide the icon. Got "${link.url}".`,
      );
    }
  }
}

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
