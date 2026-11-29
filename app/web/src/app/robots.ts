import { SITE_URL } from "@utils/site";
import type { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: "*",
    allow: "/",
    disallow: ["/login", "/signup", "/api/"],
  },
  sitemap: `${SITE_URL}/sitemap.xml`,
});

export default robots;
