import { Award } from 'lucide-react';
import { Section } from './Section';
import { SECTION_PY } from '@/lib/ui';

type CertificationsSectionProps = {
  title: string;
  subtitle: string;
  certifications: string[];
  /** Tighter spacing and the About page's title size. */
  compact?: boolean;
};

/** "Certifications & Standards" block from the About page, shared by the other site pages. */
export function CertificationsSection({ title, subtitle, certifications, compact = false }: CertificationsSectionProps) {
  return (
    <Section background="white" paddingClassName={compact ? SECTION_PY : undefined}>
      <div className={compact ? 'mb-6 text-center md:mb-10' : 'mb-10 text-center md:mb-16'}>
        <h2
          className={`mb-4 font-bold leading-tight text-neutral-900 md:text-[2.5rem] ${
            compact ? 'text-[1.75rem]' : 'text-[1.875rem]'
          }`}
        >
          {title}
        </h2>
        <p className="mx-auto max-w-3xl text-base text-neutral-600">{subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
        {certifications.map((certification) => (
          <div key={certification} className="border border-neutral-200 bg-neutral-50 p-4 text-center md:p-6">
            <Award className="mx-auto mb-3 text-brand-orange" size={40} />
            <div className="font-semibold text-neutral-900">{certification}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
