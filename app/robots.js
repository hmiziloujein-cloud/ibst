import { site } from '@/lib/site';

export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/membres', '/login'] }, sitemap: `${site.url}/sitemap.xml` };
}
