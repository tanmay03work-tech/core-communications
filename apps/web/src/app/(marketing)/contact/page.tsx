import ContactPageClient from '@/components/pages/ContactPageClient';
import StructuredData from '@/components/seo/StructuredData';
import {buildMetadata} from '@/lib/metadata';
import {breadcrumbStructuredData} from '@/lib/structured-data';

export const metadata = buildMetadata({
  title: 'Contact Our B2B PR Team in Sydney, Mumbai & New Delhi',
  description:
    'Talk to Core Communications about B2B PR, media relations and communication strategy. Teams in Sydney, Mumbai and New Delhi.',
  pathname: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <StructuredData data={breadcrumbStructuredData([{name: 'Contact', pathname: '/contact'}])} />
      <ContactPageClient />
    </>
  );
}
