import WorkPageClient from '@/components/pages/WorkPageClient';
import StructuredData from '@/components/seo/StructuredData';
import {CASE_STUDIES} from '@/lib/constants';
import {buildMetadata} from '@/lib/metadata';
import {getCaseStudies} from '@/lib/sanity/content';
import {breadcrumbStructuredData} from '@/lib/structured-data';

export const metadata = buildMetadata({
  title: 'B2B PR Case Studies: Cybersecurity, Fintech & Tech',
  description:
    'See how Core Communications built media coverage and credibility for cybersecurity, digital identity, data centre, AI and fintech companies.',
  pathname: '/work',
});

export default async function WorkPage() {
  const studies = (await getCaseStudies()) ?? CASE_STUDIES.items;

  return (
    <>
      <StructuredData data={breadcrumbStructuredData([{name: 'Work', pathname: '/work'}])} />
      <WorkPageClient studies={studies} />
    </>
  );
}
