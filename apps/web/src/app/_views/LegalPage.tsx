import {Container} from '@/components/layout/Container';
import PageHero from '@/components/ui/PageHero';

export type LegalSection = {title: string; paragraphs: string[]};

type LegalPageProps = {
  tag: string;
  heading: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export default function LegalPage({tag, heading, intro, updated, sections}: LegalPageProps) {
  return (
    <div className="bg-surface-light text-navy">
      <PageHero tag={tag} heading={heading} intro={intro} />
      <Container className="max-w-3xl space-y-10 py-[clamp(4rem,7vw,6rem)]">
        <p className="text-sm text-navy/60">Last updated: {updated}</p>
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-3 font-heading text-[1.35rem] font-semibold">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-3 text-navy/78">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </Container>
    </div>
  );
}
