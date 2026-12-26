import type {MetadataRoute} from 'next';
import {getAbsoluteUrl} from '@/lib/metadata';

export default function robots(): MetadataRoute.Robots {
  return {
    // Search and AI crawlers are all welcome. /admin is left out so that its noindex tag can be read.
    rules: {userAgent: '*', allow: '/', disallow: '/api/'},
    sitemap: getAbsoluteUrl('/sitemap.xml'),
  };
}
