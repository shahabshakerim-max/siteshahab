import type { MetadataRoute } from "next";
import { courses } from "@/lib/data";
import { industryArticles, sectorGuides } from "@/lib/industry-data";
import { projectGuides } from "@/lib/project-guides";
import { terms } from "@/lib/glossary";

// Keep the temporary Vercel host as the canonical origin until the final brand/domain is chosen.
const siteUrl = "https://siteshahab.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/industry", changeFrequency: "weekly", priority: 0.95 },
    { url: siteUrl + "/digital-marketing", changeFrequency: "weekly", priority: 0.96 },
    { url: siteUrl + "/crm", changeFrequency: "weekly", priority: 0.93 },
    ...sectorGuides.map((sector) => ({
      url: siteUrl + "/industry/" + sector.slug,
      changeFrequency: "monthly" as const,
      priority: 0.85
    })),
    { url: siteUrl + "/knowledge", changeFrequency: "weekly", priority: 0.9 },
    { url: siteUrl + "/news", changeFrequency: "daily", priority: 0.85 },
    { url: siteUrl + "/projects", changeFrequency: "monthly", priority: 0.85 },
    ...projectGuides.map((project) => ({
      url: siteUrl + "/projects/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    { url: siteUrl + "/glossary", changeFrequency: "monthly", priority: 0.8 },
    ...terms.map((term) => ({
      url: siteUrl + "/glossary/" + term.slug,
      changeFrequency: "monthly" as const,
      priority: 0.65
    })),
    { url: siteUrl + "/calculations", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/newsletter", changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl + "/assistant", changeFrequency: "monthly", priority: 0.5 },
    { url: siteUrl + "/courses", changeFrequency: "weekly", priority: 0.8 },
    { url: siteUrl + "/software", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/plugins", changeFrequency: "monthly", priority: 0.75 },
    { url: siteUrl + "/en/software", changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/en/plugins", changeFrequency: "monthly", priority: 0.65 },
    ...industryArticles.map((article) => ({
      url: siteUrl + "/knowledge/" + article.slug,
      changeFrequency: "monthly" as const,
      priority: 0.8
    })),
    ...courses.map((course) => ({
      url: siteUrl + "/courses/" + course.slug,
      lastModified: new Date(course.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65
    }))
  ];
}
