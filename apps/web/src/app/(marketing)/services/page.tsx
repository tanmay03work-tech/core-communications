import {ArrowUpRight} from 'lucide-react';
import Link from 'next/link';
import {Container} from '@/components/layout/Container';
import CTASection from '@/components/sections/CTASection';
import StructuredData from '@/components/seo/StructuredData';
import PageHero from '@/components/ui/PageHero';
import {SERVICE_PAGES} from '@/lib/landing-pages';
import {buildMetadata} from '@/lib/metadata';
import {breadcrumbStructuredData} from '@/lib/structured-data';

export const metadata = buildMetadata({
  title: 'B2B PR & Communications Services',
  description:
    'Communication strategy, media relations, content, digital visibility and web services for B2B technology companies in Australia, India and APAC.',
  pathname: '/services',
});

export default function ServicesPage() {
  return (
    <div className="bg-surface-light text-navy">
      <StructuredData data={breadcrumbStructuredData([{name: 'Services', pathname: '/services'}])} />
      <PageHero
        tag="Services"
        heading="B2B communications for companies with something complex to explain."
        intro="Strategy, media, content, digital visibility and web, delivered by one team across Sydney, Mumbai and New Delhi."
      />
      <Container className="max-w-7xl py-[clamp(4rem,7vw,6.5rem)]">
        <section>
          <h2 className="section-heading mb-8">Services</h2>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PAGES.map((page) => (
              <Link key={page.slug} href={page.pathname} className="card-work group p-7 no-underline">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="font-heading text-[1.2rem] font-semibold leading-snug">{page.name}</h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-navy/30 transition-all duration-300 group-hover:rotate-45 group-hover:text-accent" />
                </div>
                <p className="text-[0.9rem] leading-relaxed text-navy/72">{page.description}</p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
      <CTASection />
    </div>
  );
}
