import type { MetadataRoute } from "next";
import { BASE_PATH, SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  // The GitHub Pages preview stays out of search; the expertmedico.com build is indexable.
  if (BASE_PATH) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: SITE_URL + "/sitemap.xml" };
}
