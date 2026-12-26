import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import LandingPageView from '@/app/_views/LandingPageView';
import {getServicePage, SERVICE_PAGES} from '@/lib/landing-pages';
import {buildMetadata} from '@/lib/metadata';

type PageProps = {params: Promise<{slug: string}>};

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const page = getServicePage((await params).slug);
  return page ? buildMetadata(page) : {};
}

export default async function Page({params}: PageProps) {
  const page = getServicePage((await params).slug);
  if (!page) notFound();

  return <LandingPageView page={page} />;
}
