import type { MetadataRoute } from "next";
import { TOUR_PATH } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}${TOUR_PATH}`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
