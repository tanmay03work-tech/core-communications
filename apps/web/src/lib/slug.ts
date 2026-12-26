/** CMS slugs sometimes carry a leading slash or a folder; only the last segment is the slug. */
export function cleanSlug(slug: string | null | undefined) {
  if (!slug) return '';

  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    // Keep the raw value when it is not valid percent-encoding.
  }

  return decoded.trim().replace(/^\/+|\/+$/g, '').split('/').pop() ?? '';
}
