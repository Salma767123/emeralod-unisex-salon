import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "yearly", priority: 1 },
    { url: `${site.url}/men`, changeFrequency: "yearly", priority: 0.9 },
  ];
}
