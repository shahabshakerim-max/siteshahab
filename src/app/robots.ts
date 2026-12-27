import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dashboard", "/admin", "/api/", "/login", "/signup", "/auth/"] },
    sitemap: "https://siteshahab.vercel.app/sitemap.xml"
  };
}
