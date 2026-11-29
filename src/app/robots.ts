import type { MetadataRoute } from 'next';
import { IS_PRIMARY, PRIMARY_URL } from '@/lib/config';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!IS_PRIMARY) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/'] }], sitemap: `${PRIMARY_URL}/sitemap.xml`, host: PRIMARY_URL };
}
