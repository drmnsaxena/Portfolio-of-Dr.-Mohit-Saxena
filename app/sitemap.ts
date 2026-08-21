import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/experience", "/impact", "/ai-rd", "/frameworks", "/thought-leadership", "/speaking-teaching", "/media", "/contact"];
  return routes.map((route) => ({ url: `${site.domain}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "monthly" as const : "yearly" as const, priority: route === "" ? 1 : 0.7 }));
}
