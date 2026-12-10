import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export const ROUTES = ["/", "/features/", "/demo/", "/contact/", "/about/", "/blog/", "/privacy/", "/terms/", "/cookies/"];
export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((p) => ({ url: SITE_URL + p, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : p === "/demo/" ? 0.9 : ["/privacy/", "/terms/", "/cookies/"].includes(p) ? 0.2 : 0.7 }));
}
