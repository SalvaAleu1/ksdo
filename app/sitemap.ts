import type { MetadataRoute } from 'next';
import { team, slugify } from '@/lib/site';
const siteUrl = 'https://ksdoss.org';
const corePages = ['', 'about', 'programmes', 'projects', 'scholarships', 'team', 'donate', 'get-involved', 'contact', 'women-microcredit', 'privacy', 'careers', 'gallery', 'downloads', 'publications'];
const programmePages = ['education', 'teacher-development', 'women-empowerment', 'youth-empowerment', 'child-protection', 'community-development'];
export default function sitemap(): MetadataRoute.Sitemap {
 const paths = [...corePages.map(p => p ? `/${p}` : '/'), ...programmePages.map(p => `/programmes/${p}`), ...team.map(p => `/team/${slugify(p.name)}`)];
 return paths.map(path => ({ url: new URL(path, siteUrl).toString(), lastModified: new Date('2026-12-10'), changeFrequency: path === '/' ? 'weekly' : 'monthly', priority: path === '/' ? 1 : path.startsWith('/team/') || path.startsWith('/programmes/') ? 0.65 : 0.8 }));
}
