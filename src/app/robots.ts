import type { MetadataRoute } from "next";
import { site } from "@/data/content";

export const dynamic = "force-static";

/**
 * Crawlers only read robots.txt at the root of a domain, so this takes
 * effect once the site is on its own domain. The sitemap works either way.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
