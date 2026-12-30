import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/tools",
    "/guides",
    ...TOOLS.map((tool) => `/tools/${tool.slug}`),
    ...GUIDES.map((guide) => `/guides/${guide.slug}`),
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];

  // Do not publish one fabricated lastModified value for every URL.
  // Add lastModified only when each page has a reliable, page-specific date.
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
