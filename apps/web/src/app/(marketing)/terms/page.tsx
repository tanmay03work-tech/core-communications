import LegalPage from '@/app/_views/LegalPage';
import {SITE} from '@/lib/constants';
import {buildMetadata} from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Terms of Use',
  description: 'The terms that apply when you use the Core Communications website, its articles and its downloadable guides.',
  pathname: '/terms',
});

export default function TermsPage() {
  return (
    <LegalPage
      tag="Terms"
      heading="Terms of use"
      intro="The terms that apply when you use this website and its content."
      updated="27 December 2026"
      sections={[
        {
          title: 'Using this website',
          paragraphs: [
            'You may read, share and link to our pages for lawful purposes. Please do not try to disrupt the website, access it without permission or submit false details through its forms.',
          ],
        },
        {
          title: 'Content and ownership',
          paragraphs: [
            'Text, design and downloadable guides on this website belong to Core Communications unless stated otherwise. Please ask before republishing them. Client names and logos belong to their owners.',
          ],
        },
        {
          title: 'General information only',
          paragraphs: [
            'Articles, guides and case studies are general information and not legal, financial or security advice. Results described in case studies relate to those projects and do not guarantee similar results.',
          ],
        },
        {
          title: 'Links to other websites',
          paragraphs: ['We link to other websites for convenience and are not responsible for their content.'],
        },
        {
          title: 'Contact',
          paragraphs: [`Questions about these terms can be sent to ${SITE.email}.`],
        },
      ]}
    />
  );
}
