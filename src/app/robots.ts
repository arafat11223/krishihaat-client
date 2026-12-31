import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/operator", "/orders"]
    },
    sitemap: "https://krishihaat-client-blush.vercel.app/sitemap.xml"
  };
}
