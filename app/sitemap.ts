import { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/askmypdfs`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/vybestamps`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/stamp-out-spiking`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/fizno`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/woerk`,
      lastModified: new Date(),
    },
    {
      url: `${siteUrl}/work/keybalance`,
      lastModified: new Date(),
    },
  ];
}
