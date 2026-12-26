import {revalidatePath, revalidateTag} from 'next/cache';
import {NextResponse} from 'next/server';
import {safeEqual} from '@/lib/security';

type RevalidatePayload = {
  _type?: string;
  slug?: string | {current?: string};
  document?: {
    _type?: string;
    slug?: string | {current?: string};
  };
};

function resolveSlug(payload: RevalidatePayload | null) {
  const slug = payload?.slug ?? payload?.document?.slug;

  const value = typeof slug === 'string' ? slug : slug?.current;

  // Some CMS slugs carry a leading slash or a folder.
  return value?.replace(/^\/+|\/+$/g, '').split('/').pop();
}

function resolveType(payload: RevalidatePayload | null) {
  return payload?._type ?? payload?.document?._type ?? null;
}

export async function POST(request: Request) {
  const secret = request.headers.get('x-revalidate-secret');

  if (!process.env.REVALIDATE_SECRET || !secret || !safeEqual(secret, process.env.REVALIDATE_SECRET)) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }

  const payload = (await request.json().catch(() => null)) as RevalidatePayload | null;
  const slug = resolveSlug(payload);
  const documentType = resolveType(payload);

  revalidateTag('sanity', {expire: 0});

  if (documentType === 'siteSettings') {
    revalidateTag('siteSettings', {expire: 0});
  }

  if (documentType === 'service') {
    revalidateTag('services', {expire: 0});
  }

  if (documentType === 'teamMember') {
    revalidateTag('teamMembers', {expire: 0});
  }

  if (documentType === 'clientLogo') {
    revalidateTag('clientLogos', {expire: 0});
  }

  if (documentType === 'caseStudy') {
    revalidateTag('caseStudies', {expire: 0});
    if (slug) {
      revalidateTag(`caseStudy:${slug}`, {expire: 0});
      revalidatePath(`/work/${slug}`);
    }
  }

  if (documentType === 'blogPost') {
    revalidateTag('blogPosts', {expire: 0});
    if (slug) {
      revalidateTag(`blogPost:${slug}`, {expire: 0});
      revalidatePath(`/blogs/${slug}`);
    }
    revalidatePath('/blogs');
  }

  revalidatePath('/');
  revalidatePath('/work');
  revalidatePath('/sitemap.xml');

  return NextResponse.json({
    ok: true,
    revalidated: true,
    slug: slug ?? null,
    type: documentType,
  });
}
