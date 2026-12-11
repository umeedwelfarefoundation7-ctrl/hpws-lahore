import type { MetadataRoute } from "next";
import storiesData from "@/data/content/stories.json";
import partnersData from "@/data/content/partners.json";
import type { Partner, Story } from "@/lib/types";

export const dynamic = "force-static";

/** Set NEXT_PUBLIC_SITE_URL to your production domain before deploying. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.org";
  const routes = [
    "",
    "/about",
    "/director",
    "/hemophilia",
    "/emergency",
    "/registration",
    "/physiotherapy",
    "/education",
    "/stories",
    "/partners",
    "/donations",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticEntries = routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));

  const storyEntries = (storiesData as Story[])
    .filter((s) => s.published)
    .map((s) => ({ url: `${base}/stories/${s.slug}`, lastModified: new Date() }));

  const partnerEntries = (partnersData as Partner[]).map((p) => ({
    url: `${base}/partners/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticEntries, ...storyEntries, ...partnerEntries];
}
