import {createClient, type QueryParams} from '@sanity/client';
import {apiVersion, dataset, projectId} from './env';

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      // Next.js caches the responses, so the origin is always asked for fresh content.
      useCdn: false,
      perspective: 'published',
    })
  : null;

type SanityFetchOptions = {
  query: string;
  params?: QueryParams;
  tags?: string[];
};

/**
 * Returns null when Sanity is not configured. Request failures are thrown on purpose: during
 * revalidation Next.js then keeps serving the last good page instead of caching an empty one.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
}: SanityFetchOptions): Promise<T | null> {
  if (!client) {
    return null;
  }

  return client.fetch<T>(query, params, {
    next: {revalidate: 60, tags: ['sanity', ...tags]},
  });
}
