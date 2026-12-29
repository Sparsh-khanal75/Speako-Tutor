import type { MetadataRoute } from "next";
import { lessons } from "@/content/course";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/learn", "/cards", "/privacy", ...lessons.map((l) => `/lesson/${l.id}`)].map((path) => ({ url: site + path }));
}
