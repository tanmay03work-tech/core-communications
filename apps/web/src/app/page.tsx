import HomePage from '@/app/_views/HomePage';
import {buildMetadata} from '@/lib/metadata';
import {getClientLogos} from '@/lib/sanity/content';

export const metadata = buildMetadata({
  title: 'B2B PR Agency for Tech & Cybersecurity | Core Communications',
  absoluteTitle: true,
  description:
    'B2B PR and communications agency for cybersecurity, digital identity, healthtech and technology companies across Australia, India and APAC.',
  pathname: '/',
});

export default async function MarketingHomePage() {
  return <HomePage clientLogos={await getClientLogos()} />;
}
