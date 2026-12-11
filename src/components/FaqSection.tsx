import { Section } from './Section';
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
    <Section background={background}>
      <JsonLd data={faqPageJsonLd(faqs, path)} />
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-neutral-900">{title}</h2>
          {intro && <p className="text-lg text-neutral-600">{intro}</p>}
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left text-lg font-semibold text-neutral-900 [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold">{faq.question}</h3>
                <span
                  aria-hidden="true"
                  className="mt-1 text-2xl leading-none text-brand-orange transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-neutral-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
