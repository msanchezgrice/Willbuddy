export const siteConfig = {
  name: "WillBuddy",
  title: "WillBuddy: Texas estate planning, one question at a time",
  description:
    "Answer plain-English questions about guardians, property, healthcare, and finances, then bring organized Texas draft documents to an attorney. Free to plan, $49 for the drafts.",
  url: getSiteUrl(),
};

export function getSiteUrl(): string {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim();

  return (configuredUrl || "https://mywillbuddy.com").replace(/\/+$/, "");
}

export function absoluteUrl(path = "/"): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
}
