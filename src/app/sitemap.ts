import type { MetadataRoute } from "next";
import { courses } from "@/lib/data";

const siteUrl = "https://siteshahab.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    ...courses.map((course) => ({
      url: `${siteUrl}/courses/${course.slug}`,
      lastModified: new Date(course.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];
}
