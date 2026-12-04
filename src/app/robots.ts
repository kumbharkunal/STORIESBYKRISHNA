import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

// Crawling stays allowed so crawlers can read the page's own noindex while flags.indexable is
// false. A robots.txt block would hide that noindex and let the bare URL be indexed from links.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
