import LegalPage from '@/app/_views/LegalPage';
import {SITE} from '@/lib/constants';
import {buildMetadata} from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How Core Communications collects, uses and protects the details you share through this website.',
  pathname: '/privacy',
});

export default function PrivacyPage() {
  return (
    <LegalPage
      tag="Privacy"
      heading="Privacy policy"
      intro="What we collect through this website, why we collect it and how to contact us about it."
      updated="27 December 2026"
      sections={[
        {
          title: 'What we collect',
          paragraphs: [
            'Contact form: your name, email address, the services you are interested in and any message you write.',
            'Article and guide forms: your name, email address, phone number and the article you asked for.',
            'Usage data: pages visited, device and browser type, approximate location and performance measurements, collected through analytics tools.',
          ],
        },
        {
          title: 'How we use it',
          paragraphs: [
            'We use your details to answer your enquiry, give you access to the content you asked for and follow up about our services. We use usage data to understand and improve the website. We do not sell personal information.',
          ],
        },
        {
          title: 'Services that process data for us',
          paragraphs: [
            'We use Vercel for hosting and performance analytics, Cloudflare for security and spam protection, Sanity for content and enquiry storage, Resend for email delivery and Google Analytics for visitor statistics. These providers may process data outside your country.',
          ],
        },
        {
          title: 'Cookies and browser storage',
          paragraphs: [
            'Google Analytics sets cookies to tell visits apart. We also store a small marker in your browser to remember that you have unlocked our articles. You can delete or block both in your browser settings.',
          ],
        },
        {
          title: 'Your choices',
          paragraphs: [
            `You can ask to see, correct or delete the personal information we hold about you, or tell us to stop contacting you, by emailing ${SITE.email}.`,
          ],
        },
      ]}
    />
  );
}
