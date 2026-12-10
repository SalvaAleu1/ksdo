import type { MetadataRoute } from 'next';
const siteUrl = 'https://ksdoss.org';
export default function robots(): MetadataRoute.Robots { return { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl }; }
