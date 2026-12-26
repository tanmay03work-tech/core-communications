import {ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {Container} from '@/components/layout/Container';
import CTASection from '@/components/sections/CTASection';
import StructuredData from '@/components/seo/StructuredData';
import PageHero from '@/components/ui/PageHero';
import SectionLabel from '@/components/ui/SectionLabel';
import {CASE_STUDIES} from '@/lib/constants';
import {SERVICE_PAGES, type LandingPage} from '@/lib/landing-pages';
import {getAbsoluteUrl} from '@/lib/metadata';
import {breadcrumbStructuredData, organizationReference} from '@/lib/structured-data';

export default function LandingPageView({page}: {page: LandingPage}) {
  const caseStudies = CASE_STUDIES.items.filter((study) => page.caseStudySlugs.includes(study.slug));
  const siblings = SERVICE_PAGES.filter((sibling) => sibling.slug !== page.slug);
  const breadcrumbs = [
    {name: 'Services', pathname: '/services'},
    {name: page.name, pathname: page.pathname},
  ];

  return (
    <div className="bg-surface-light text-navy">
      <StructuredData data={breadcrumbStructuredData(breadcrumbs)} />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: page.name,
          description: page.description,
          url: getAbsoluteUrl(page.pathname),
          provider: organizationReference(),
          areaServed: ['Australia', 'India', 'Asia-Pacific'],
        }}
      />

      <PageHero tag={page.name} heading={page.heading} intro={page.intro} />

      <section className="py-[clamp(4rem,7vw,6.5rem)]">
        <Container className="grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <h2 className="section-heading mb-8">{page.listHeading}</h2>
            <ul className="border-t border-navy/10">
              {page.list.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-navy/10 py-3.5 text-[0.95rem] text-navy/78">
                  <span aria-hidden="true" className="mt-1.5 text-[0.6rem] text-accent">
                    ◆
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-heading mb-8">Our approach</h2>
            <div className="space-y-4">
              {page.approach.map((step) => (
                <div key={step.title} className="card-feature p-6">
                  <h3 className="font-heading text-[1.1rem] font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-navy/74">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-navy/8 bg-white py-[clamp(4rem,7vw,6.5rem)]">
        <Container className="max-w-7xl">
          <SectionLabel className="text-primary">Case Studies</SectionLabel>
          <h2 className="section-heading mb-10">Related work</h2>
          <div className="grid gap-5 lg:grid-cols-2">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/work/${study.slug}`}
                className="card-work group flex flex-col justify-between p-[var(--card-pad)] no-underline"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-4 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-primary/72">
                    {study.tag}
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
                  </div>
                  <h3 className="mb-3 font-heading text-[1.4rem] font-semibold leading-snug tracking-tight">{study.title}</h3>
                  <p className="text-[0.92rem] leading-relaxed text-navy/74">{study.desc}</p>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-5 border-t border-navy/[0.07] pt-6">
                  {study.stats.slice(0, 2).map((stat) => (
                    <div key={stat.label}>
                      <div className="font-heading text-[1.9rem] font-semibold leading-none tracking-tight">{stat.value}</div>
                      <div className="mt-1.5 text-[0.64rem] font-bold uppercase tracking-[0.16em] text-navy/62">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <nav aria-label="Other services" className="mt-12 flex flex-wrap gap-3">
            {siblings.map((sibling) => (
              <Link
                key={sibling.slug}
                href={sibling.pathname}
                className="border border-navy/12 px-5 py-2.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-navy/70 no-underline transition-colors duration-200 hover:border-accent hover:text-navy"
              >
                {sibling.name}
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <CTASection />
    </div>
  );
}
