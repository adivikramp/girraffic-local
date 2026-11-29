import { GALLERY_TEMPLATES } from "@templates/templates.constants";
import { SITE_URL } from "@utils/site";
import type { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    {
      url: `${SITE_URL}/templates`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/signup`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const templateRoutes: MetadataRoute.Sitemap = GALLERY_TEMPLATES.map((t) => ({
    url: `${SITE_URL}/templates/playground/${t.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...templateRoutes];
};

export default sitemap;
