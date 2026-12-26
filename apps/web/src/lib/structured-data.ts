import {SITE} from '@/lib/constants';
import {getAbsoluteUrl, getSiteUrl} from '@/lib/metadata';

const LINKEDIN_URL = 'https://www.linkedin.com/company/core-communications-biz';

const organizationId = () => `${getSiteUrl()}/#organization`;

export function organizationReference() {
  return {'@type': 'Organization', '@id': organizationId(), name: 'Core Communications', url: getSiteUrl()};
}

/** Describes the agency and the website once, for every page. */
export function siteStructuredData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': organizationId(),
        name: 'Core Communications',
        description: SITE.description,
        url: getSiteUrl(),
        logo: getAbsoluteUrl('/brand/logo-512.png'),
        image: getAbsoluteUrl('/og'),
        email: SITE.email,
        telephone: SITE.phones.map((phone) => phone.href.replace('tel:', '')),
        areaServed: ['Australia', 'India', 'Asia-Pacific'],
        address: [
          {'@type': 'PostalAddress', addressLocality: 'Sydney', addressCountry: 'AU'},
          {'@type': 'PostalAddress', addressLocality: 'Mumbai', addressCountry: 'IN'},
          {'@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN'},
        ],
        sameAs: [LINKEDIN_URL],
      },
      {
        '@type': 'WebSite',
        '@id': `${getSiteUrl()}/#website`,
        name: 'Core Communications',
        url: getSiteUrl(),
        publisher: {'@id': organizationId()},
      },
    ],
  };
}

export function breadcrumbStructuredData(items: Array<{name: string; pathname: string}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{name: 'Home', pathname: '/'}, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getAbsoluteUrl(item.pathname),
    })),
  };
}
