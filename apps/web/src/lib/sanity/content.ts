import {sanityFetch} from '@/lib/sanity/client';
import {
  getAllBlogPostsQuery,
  getAllCaseStudiesQuery,
  getBlogPostBySlugQuery,
  getCaseStudyBySlugQuery,
  getClientLogosQuery,
  getFeaturedCaseStudiesQuery,
  getSiteSettingsQuery,
  getSitemapEntriesQuery,
  type GetAllBlogPostsResult,
  type GetAllCaseStudiesResult,
  type GetBlogPostBySlugResult,
  type GetCaseStudyBySlugResult,
  type GetClientLogosResult,
  type GetFeaturedCaseStudiesResult,
  type GetSiteSettingsResult,
  type SitemapEntry,
} from '@/lib/sanity/queries';
import {cleanSlug} from '@/lib/slug';

export async function getSiteSettings() {
  return sanityFetch<GetSiteSettingsResult>({
    query: getSiteSettingsQuery,
    tags: ['siteSettings'],
  });
}

export async function getCaseStudies() {
  return sanityFetch<GetAllCaseStudiesResult>({
    query: getAllCaseStudiesQuery,
    tags: ['caseStudies'],
  });
}

export async function getCaseStudyBySlug(slug: string) {
  return sanityFetch<GetCaseStudyBySlugResult>({
    query: getCaseStudyBySlugQuery,
    params: {slug},
    tags: ['caseStudies', `caseStudy:${slug}`],
  });
}

export async function getFeaturedCaseStudies() {
  return sanityFetch<GetFeaturedCaseStudiesResult>({
    query: getFeaturedCaseStudiesQuery,
    tags: ['caseStudies'],
  });
}

export async function getBlogPosts() {
  return sanityFetch<GetAllBlogPostsResult>({
    query: getAllBlogPostsQuery,
    tags: ['blogPosts'],
  });
}

export async function getBlogPostBySlug(slug: string) {
  return sanityFetch<GetBlogPostBySlugResult>({
    query: getBlogPostBySlugQuery,
    params: {slug},
    tags: ['blogPosts', `blogPost:${slug}`],
  });
}

export async function getClientLogos() {
  return sanityFetch<GetClientLogosResult>({
    query: getClientLogosQuery,
    tags: ['clientLogos'],
  });
}

/** Slugs and last-change dates, used for the sitemap and for prerendering. */
export async function getEntries(type: 'blogPost' | 'caseStudy') {
  const entries = await sanityFetch<SitemapEntry[]>({
    query: getSitemapEntriesQuery,
    params: {type},
    tags: [type === 'blogPost' ? 'blogPosts' : 'caseStudies'],
  });

  return (entries ?? [])
    .map((entry) => ({...entry, slug: cleanSlug(entry.slug)}))
    .filter((entry) => entry.slug);
}
