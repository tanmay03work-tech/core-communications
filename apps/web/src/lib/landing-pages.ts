import {CASE_STUDIES, SERVICES} from '@/lib/constants';

export type LandingPage = {
  slug: string;
  pathname: string;
  name: string;
  /** Page title for search results. */
  title: string;
  heading: string;
  description: string;
  intro: string;
  listHeading: string;
  list: readonly string[];
  approach: ReadonlyArray<{title: string; text: string}>;
  caseStudySlugs: ReadonlyArray<(typeof CASE_STUDIES.items)[number]['slug']>;
};

type ServiceSlug = (typeof SERVICES.items)[number]['slug'];
type ServiceCopy = Pick<LandingPage, 'title' | 'heading' | 'description' | 'intro' | 'approach' | 'caseStudySlugs'>;

const SERVICE_COPY: Record<ServiceSlug, ServiceCopy> = {
  'strategy-and-reputation': {
    title: 'B2B Communication Strategy & Reputation Management',
    heading: 'Communication strategy that holds up in the boardroom and the newsroom.',
    description:
      'Communication strategy, stakeholder mapping, media training and crisis communications for B2B technology companies in Australia, India and APAC.',
    intro:
      'We work out who needs to believe in your business, what they need to hear, and where they will hear it. Then we build the messaging, the campaigns and the spokespeople to carry it.',
    approach: [
      {title: 'Start with the commercial goal', text: 'Messaging is aligned to growth, funding, partnerships and sales, so every announcement has a job to do.'},
      {title: 'Map the people who matter', text: 'Investors, customers, regulators, partners and media each need a different version of the same story.'},
      {title: 'Prepare before the pressure', text: 'Media training, issue planning and clear lines of approval make a hard week easier to manage.'},
    ],
    caseStudySlugs: ['ai-ethics-enterprise-platform', 'leading-crypto-platform'],
  },
  'media-and-influence': {
    title: 'B2B Media Relations & Thought Leadership PR',
    heading: 'Earned media that builds authority, not just mentions.',
    description:
      'Media relations, journalist engagement, executive profiling and thought leadership for technology companies in Australia, India and APAC.',
    intro:
      'We place complex technology stories with the journalists who can judge them. That means national business press, trade titles and specialist security, identity and fintech media.',
    approach: [
      {title: 'Find the angle', text: 'We look at journalist behaviour, sector context and the news cycle before we pitch, so the story fits the outlet.'},
      {title: 'Build the spokesperson', text: 'Executive profiling and commentary turn your leaders into people the media calls back.'},
      {title: 'Keep the relationship', text: 'Briefings and media workshops keep your sector understood between announcements.'},
    ],
    caseStudySlugs: ['leading-international-cybersecurity-company', 'australian-fintech-lender'],
  },
  'content-and-creative': {
    title: 'B2B Content: Whitepapers, Case Studies & Press Releases',
    heading: 'One strong asset. Multiple narratives.',
    description:
      'Press releases, leadership articles, whitepapers, case studies, newsletters and video content for B2B technology brands.',
    intro:
      'Research, reports and case studies cost effort to produce. We plan them so that each one feeds media, sales, search and social instead of being published once and forgotten.',
    approach: [
      {title: 'Write for the reader', text: 'Technical depth stays, jargon goes. Business readers should be able to act on what they read.'},
      {title: 'Design for reuse', text: 'One report can become a media briefing, a byline series, a sales tool and social content.'},
      {title: 'Structure for search and AI', text: 'Content is laid out so that search engines and AI summaries can understand and quote it.'},
    ],
    caseStudySlugs: ['identity-technology-expert', 'australian-fintech-lender'],
  },
  'digital-visibility': {
    title: 'Digital PR, Social & AI Search Visibility (GEO)',
    heading: 'Be found where buyers now ask their questions.',
    description:
      'Digital PR, paid and earned social strategy, speaker curation and generative engine optimisation (GEO) for B2B technology companies.',
    intro:
      'Buyers check search, LinkedIn and AI assistants before they talk to you. We help credible coverage and clear content show up in all three.',
    approach: [
      {title: 'See what already surfaces', text: 'We look at how your company appears in search results and AI answers, and why some stories surface while others disappear.'},
      {title: 'Strengthen the sources', text: 'Earned coverage and well structured content give search and AI systems something reliable to cite.'},
      {title: 'Extend the reach', text: 'Social strategy, speakers and expert voices carry the same message to the right audience.'},
    ],
    caseStudySlugs: ['ai-ethics-enterprise-platform', 'identity-technology-expert'],
  },
  'web-and-digital-experiences': {
    title: 'B2B Website & Landing Page Development',
    heading: 'A website that explains what you do and why it matters.',
    description:
      'Website development, landing pages, conversion journeys and UX optimisation for B2B technology companies in Australia and India.',
    intro:
      'Good coverage sends people to your website. We make sure the site continues the story and gives visitors a clear next step.',
    approach: [
      {title: 'Clarify the message', text: 'Structure and copy are built around the questions your buyers arrive with.'},
      {title: 'Shorten the path', text: 'Landing pages and conversion journeys remove the steps between interest and conversation.'},
      {title: 'Improve with use', text: 'UX optimisation is based on how visitors behave, not on assumptions.'},
    ],
    caseStudySlugs: ['ai-ethics-enterprise-platform'],
  },
};

export const SERVICE_PAGES: readonly LandingPage[] = SERVICES.items.map((service) => ({
  ...SERVICE_COPY[service.slug],
  slug: service.slug,
  pathname: `/services/${service.slug}`,
  name: service.title,
  listHeading: 'What is included',
  list: service.capabilities,
}));

export function getServicePage(slug: string) {
  return SERVICE_PAGES.find((page) => page.slug === slug);
}
