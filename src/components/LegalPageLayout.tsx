import { ReactNode } from 'react';
import { Section } from './Section';
import { CARD_TITLE, DESC, HERO_PY, SECTION_PY, TITLE } from '@/lib/ui';

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalPageLayout({ title, lastUpdated, children }: LegalPageLayoutProps) {
  return (
    <div>
      <section className={`bg-neutral-900 text-white ${HERO_PY}`}>
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
          <h1 className={`mb-3 ${TITLE}`}>{title}</h1>
          <p className="text-neutral-400 text-[0.875rem]">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <Section background="white" paddingClassName={SECTION_PY}>
        <article className="max-w-4xl mx-auto legal-prose">{children}</article>
      </Section>
    </div>
  );
}
