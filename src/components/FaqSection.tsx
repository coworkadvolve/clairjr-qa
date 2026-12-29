import { Section } from './Section';
import { DESC, SECTION_PY, TITLE } from '@/lib/ui';
import { JsonLd, faqPageJsonLd } from '@/lib/seo/jsonld';
import type { Faq } from '@/lib/seo/faqs';

interface FaqSectionProps {
  faqs: Faq[];
  /** Page path, used in the FAQPage structured data. */
  path: string;
  title?: string;
  intro?: string;
  background?: 'white' | 'gray';
}

/**
 * Visible FAQ list plus matching FAQPage structured data. Rendered on the server with
 * <details>, so the answers are in the HTML for search engines and AI crawlers and need no JavaScript.
 */
export function FaqSection({
  faqs,
  path,
  title = 'Frequently Asked Questions',
  intro,
  background = 'white',
}: FaqSectionProps) {
  if (!faqs.length) return null;

  return (
    <Section background={background} paddingClassName={SECTION_PY}>
      <JsonLd data={faqPageJsonLd(faqs, path)} />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-5 md:mb-8">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>{title}</h2>
          {intro && <p className={`text-neutral-600 ${DESC}`}>{intro}</p>}
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-3.5 md:py-4">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 md:gap-6 text-left text-base md:text-lg font-semibold text-neutral-900 [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-semibold md:text-lg">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-1 text-2xl leading-none text-brand-orange transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className={`mt-2 md:mt-3 text-neutral-600 ${DESC}`}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
