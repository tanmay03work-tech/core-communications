import type {MetadataRoute} from 'next';
import {getAbsoluteUrl} from '@/lib/metadata';
import {getEntries} from '@/lib/sanity/content';

const STATIC_PATHS = ['/', '/work', '/blogs', '/contact', '/privacy', '/terms'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [studies, posts] = await Promise.all([getEntries('caseStudy'), getEntries('blogPost')]);

  return [
    ...STATIC_PATHS.map((path) => ({url: getAbsoluteUrl(path)})),
    ...studies.map(({slug, updatedAt}) => ({url: getAbsoluteUrl(`/work/${slug}`), lastModified: updatedAt})),
    ...posts.map(({slug, updatedAt}) => ({url: getAbsoluteUrl(`/blogs/${slug}`), lastModified: updatedAt})),
  ];
}
