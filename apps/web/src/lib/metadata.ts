import type {Metadata} from 'next';
import {getSanityImageUrl} from '@/lib/sanity/image';
import type {SanityImage} from '@/types';

const DEFAULT_SITE_URL = 'https://www.corecommunication.biz';
const BRAND_NAME = 'Core Communications';

type BuildMetadataInput = {
  title: string;
  description: string;
  pathname?: string;
  ogImage?: SanityImage | null;
  ogType?: 'website' | 'article';
  /** Use the title as it is, without the brand suffix. */
  absoluteTitle?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
};

type OpenGraphImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export function getSiteUrl() {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getAbsoluteUrl(pathname = '/') {
  return new URL(pathname, getSiteUrl()).toString();
}

export function getSiteVerificationMetadata() {
  const google = process.env.GOOGLE_SITE_VERIFICATION;
  const bing = process.env.BING_SITE_VERIFICATION;

  if (!google && !bing) {
    return undefined;
  }

  return {
    google: google || undefined,
    other: bing ? {'msvalidate.01': bing} : undefined,
  };
}

/** Drops CMS text that is only hashtags, which is of no use as a title or a summary. */
export function meaningfulText(text: string | null | undefined) {
  const clean = text?.replace(/\s+/g, ' ').trim() ?? '';
  return clean.replace(/#[\p{L}\p{N}_]+/gu, '').trim() ? clean : undefined;
}

function normalizeTitle(title: string) {
  return title.replace(/\s*\|\s*Core Communications$/i, '').trim();
}

export function buildOgImageUrl({
  title,
  description,
  type,
}: {
  title: string;
  description?: string;
  type?: string;
}) {
  const url = new URL('/og', getSiteUrl());
  url.searchParams.set('title', title);

  if (description) {
    url.searchParams.set('description', description);
  }

  if (type) {
    url.searchParams.set('type', type);
  }

  return url.toString();
}

function getMetadataImage(title: string, description: string, ogImage?: SanityImage | null): OpenGraphImage {
  const resolvedOgImage = ogImage ? getSanityImageUrl(ogImage, {width: 1200, height: 630, fit: 'crop', quality: 85}) : '';

  return {
    url: resolvedOgImage || buildOgImageUrl({title, description, type: 'website'}),
    width: 1200,
    height: 630,
    alt: title,
  };
}

export function buildMetadata({
  title,
  description,
  pathname = '/',
  ogImage,
  ogType = 'website',
  absoluteTitle = false,
  publishedTime,
  modifiedTime,
}: BuildMetadataInput): Metadata {
  const normalizedTitle = normalizeTitle(title);
  const canonical = getAbsoluteUrl(pathname);
  const image = getMetadataImage(normalizedTitle, description, ogImage);

  return {
    title: absoluteTitle ? {absolute: title} : normalizedTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: normalizedTitle,
      description,
      ...(ogType === 'article' ? {type: 'article', publishedTime, modifiedTime} : {type: 'website'}),
      url: canonical,
      siteName: BRAND_NAME,
      locale: 'en_AU',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: normalizedTitle,
      description,
      images: [image.url],
    },
  };
}
