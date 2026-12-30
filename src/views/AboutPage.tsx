import Link from 'next/link';
import {
  Award,
  Eye,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Sun,
  Target,
  TrendingUp,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { CertificationsSection } from '../components/CertificationsSection';
import { CardCarousel } from '../components/CardCarousel';
import { ClampOnMobile } from '../components/ClampOnMobile';
import { CARD_TITLE, SECTION_PY, TITLE } from '@/lib/ui';
import { routes } from '@/lib/routes';
import type { AboutPageContent, AboutPageIcon } from '@/lib/content-types';

interface AboutPageProps {
  content: AboutPageContent;
}

function WireIcon({ size = 24, className, strokeWidth = 2, ...props }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M3 18.5 5.5 21 15 11.5 12.5 9z" />
      <path d="M14 10.3 20 4.3" />
      <path d="M14.5 11.5l6.5-3" />
      <path d="M12.5 9.5l3-6.5" />
    </svg>
  );
}

const iconMap = {
  zap: Lightbulb,
  award: Award,
  heart: Leaf,
  target: Target,
  eye: Eye,
  globe: Sun,
  shieldCheck: ShieldCheck,
  lightbulb: Lightbulb,
  leaf: Leaf,
  trendingUp: TrendingUp,
  cable: WireIcon,
  sun: Sun,
} satisfies Record<AboutPageIcon, ComponentType<LucideProps>>;

const JG_GROUP_PARAGRAPHS = [
  'Clair Electronics Pvt. Ltd. is part of the JG Group, a well-established industrial conglomerate with a legacy spanning over 117 years.',
  'Founded in 1909, JG Group has cultivated a diversified presence across manufacturing, import and export, hospitality, real estate and other sectors, serving private, public and social-sector institutions.',
  'For Clair Electronics Pvt. Ltd., this long-standing foundation brings generations of enterprise, experience and values as the company continues to consistently evolve with India’s electrical needs.',
];

export function AboutPage({ content }: AboutPageProps) {
  const statCount = content.stats.length;
  const lastRowStart = statCount - (statCount % 2 || 2);

  return (
    <div>
      <section className="bg-neutral-900 py-8 text-white md:py-12">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="mb-4 inline-block bg-brand-orange/15 px-4 py-2">
              <span className="text-sm font-semibold uppercase tracking-wider text-brand-orange">
                {content.eyebrow}
              </span>
            </div>
            <h1 className={`mb-3 ${TITLE}`}>{content.pageTitle}</h1>
            <p className="text-base leading-relaxed text-neutral-300">{content.heroSubtitle}</p>
          </div>
        </div>
      </section>

      {/* Stats: 2 x 2 on phones, one row on desktop, with divider lines between them. */}
      <Section background="white" paddingClassName="py-6 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {content.stats.map((stat, index) => {
            const dividers = [
              index % 2 === 0 && index < statCount - 1 ? 'border-r' : '',
              index < lastRowStart ? 'border-b' : '',
              index < statCount - 1 ? 'md:border-r' : 'md:border-r-0',
              'md:border-b-0',
            ].join(' ');

            return (
              <div key={stat.value} className={`border-neutral-200 px-2 py-5 text-center md:py-2 ${dividers}`}>
                <div className="mb-1 text-2xl font-bold text-brand-orange sm:text-3xl md:text-4xl">{stat.value}</div>
                <div className="text-sm font-medium text-neutral-600 md:text-base">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Story: on phones the image sits between the title and the text; on desktop text left, image right. */}
      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-0">
          <h2 className={`text-neutral-900 lg:col-start-1 lg:row-start-2 lg:mb-6 ${TITLE}`}>{content.storyTitle}</h2>

          <div className="overflow-hidden bg-white lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:self-center">
            <img
              src={content.storyImage}
              alt="Clair lighting and electrical products"
              className="block h-auto w-full object-contain"
            />
          </div>

          <div className="space-y-4 text-base leading-relaxed text-neutral-700 lg:col-start-1 lg:row-start-3">
            {content.storyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      {/* JG Group legacy: on phones the image sits between the title and the text; on desktop image left, text right. */}
      <Section background="white" paddingClassName={SECTION_PY}>
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-0">
          <div className="lg:col-start-2 lg:row-start-2 lg:mb-6">
            <p className={`mb-0 uppercase tracking-[1px] text-brand-orange ${TITLE}`}>The JG Group</p>
            <h2 className="mt-1 text-[20px] font-semibold leading-tight text-neutral-900 md:text-[24px]">
              A century-strong legacy
            </h2>
          </div>

          <div className="relative overflow-hidden bg-white lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:self-center">
            <img
              src="/about/jg-group-mumbai.webp"
              alt="Mumbai: the Bandra-Worli Sea Link and the Marine Drive skyline"
              className="block h-auto w-full object-contain"
              loading="lazy"
              decoding="async"
            />
            {/* JG Group logo, top-right corner; the shadow keeps the white mark readable on the light sky. */}
            <img
              src="/about/jg-logo-white.svg"
              alt="JG Group"
              width={68}
              height={47}
              className="absolute right-3 top-3 h-auto w-14 drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)] md:right-5 md:top-5 md:w-20"
            />
          </div>

          <div className="space-y-4 text-base leading-relaxed text-neutral-700 lg:col-start-2 lg:row-start-3">
            {JG_GROUP_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="mb-8 text-center md:mb-12">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>{content.solutionsTitle}</h2>
          <p className="mx-auto max-w-3xl text-base text-neutral-600">{content.solutionsSubtitle}</p>
        </div>

        <CardCarousel label={content.solutionsTitle}>
          {content.solutions.map((solution) => {
            const Icon = iconMap[solution.icon] || Lightbulb;

            return (
              <div
                key={solution.title}
                className="flex w-full flex-col overflow-hidden border border-neutral-200 bg-white transition-shadow hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
                  {solution.image ? (
                    <img
                      src={solution.image}
                      alt={`${solution.title} by Clair`}
                      className="block h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <div className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-md">
                    <Icon className="text-brand-orange" size={22} />
                  </div>
                </div>
                <div className="flex-1 p-5 md:p-6">
                  <h3 className={`mb-2 ${CARD_TITLE}`}>{solution.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-700 md:text-base">{solution.description}</p>
                </div>
              </div>
            );
          })}
        </CardCarousel>
      </Section>

      <section className="bg-white py-10 md:py-14">
        <div className="grid items-stretch overflow-hidden lg:grid-cols-[3fr_2fr]">
          <div className="relative min-h-[260px] md:min-h-[420px] lg:min-h-0">
            <img
              src={content.tortekImage}
              alt="Tortek by Clair wires and cables"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="flex flex-col px-4 pt-6 sm:px-8 md:px-10 lg:px-10 lg:pt-0">
            <p className="mb-3 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-brand-orange md:mb-5 md:text-[0.875rem]">
              {content.tortekEyebrow}
            </p>
            <h2 className={`border-b border-neutral-200 pb-5 text-neutral-900 md:pb-6 ${TITLE}`}>{content.tortekTitle}</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-neutral-700 md:mt-6">
              {content.tortekParagraphs.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? 'font-medium text-neutral-800' : undefined}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-6 h-1 w-12 bg-brand-orange md:mt-8" />
          </div>
        </div>
      </section>

      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
          {[
            { Icon: Target, title: content.missionTitle, text: content.missionText },
            { Icon: Sun, title: content.visionTitle, text: content.visionText },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="border border-neutral-200 bg-white p-5 shadow-sm md:p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange/10 md:mb-6 md:h-16 md:w-16">
                <Icon className="text-brand-orange" size={28} />
              </div>
              <h2 className={`mb-3 text-neutral-900 md:mb-4 ${TITLE}`}>{title}</h2>
              <p className="text-base leading-relaxed text-neutral-700">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white" paddingClassName={SECTION_PY}>
        <div className="mb-8 text-center md:mb-12">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>{content.valuesTitle}</h2>
          <p className="mx-auto max-w-3xl text-base text-neutral-600">{content.valuesSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-2 md:gap-6 lg:grid-cols-5 [&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:col-span-1 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
          {content.values.map((value) => {
            const Icon = iconMap[value.icon] || Award;

            return (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange/10 md:mb-5 md:h-20 md:w-20">
                  <Icon className="text-brand-orange" size={30} />
                </div>
                <h3 className="mb-2 text-lg font-semibold leading-tight text-neutral-900 md:text-[1.5rem]">{value.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600 md:text-base">{value.description}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="gray" paddingClassName={SECTION_PY}>
        <div>
          <div className="mb-8 max-w-3xl md:mb-12">
            <h2 className={`mb-3 text-neutral-900 md:mb-5 ${TITLE}`}>{content.leadersTitle}</h2>
            <p className="text-base leading-relaxed text-neutral-600">{content.leadersText}</p>
          </div>

          <div className="space-y-6 md:space-y-8">
            {content.leaders.map((leader, index) => (
              <article
                key={leader.name}
                className={`grid overflow-hidden border border-neutral-200 bg-white ${
                  index % 2 === 0 ? 'md:grid-cols-[2fr_3fr]' : 'md:grid-cols-[3fr_2fr]'
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-neutral-200 md:aspect-auto ${
                    index % 2 === 0 ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <img
                    src={leader.image}
                    alt={`Representative leadership visual for ${leader.name}`}
                    className="absolute inset-0 h-full w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div
                  className={`flex flex-col justify-center p-5 md:p-8 lg:px-10 lg:py-9 ${
                    index % 2 === 0 ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-brand-orange md:mb-3 md:text-[0.875rem]">
                    {leader.role}
                  </p>
                  <h3 className="mb-2 text-[1.25rem] font-bold leading-tight text-neutral-900 md:mb-4 md:text-[1.75rem]">{leader.name}</h3>
                  <ClampOnMobile className="space-y-3 text-base leading-relaxed">
                    {leader.description.split('\n\n').map((paragraph, paragraphIndex) => (
                      <p
                        key={paragraph}
                        className={
                          paragraphIndex === 0
                            ? 'font-semibold text-brand-orange'
                            : 'text-neutral-700'
                        }
                      >
                        {paragraph}
                      </p>
                    ))}
                  </ClampOnMobile>
                </div>
              </article>
            ))}
          </div>

          {content.leadersNote ? (
            <p className="mt-5 text-center text-sm text-neutral-500">{content.leadersNote}</p>
          ) : null}
        </div>
      </Section>

      <section className="relative h-[340px] overflow-hidden md:h-[500px]">
        <img
          src={content.ecosystemImage}
          alt="Clair lighting, solar, wires and cables solutions"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-gradient-to-t from-black/85 via-black/70 to-black/50 backdrop-blur-md">
          <div className="container mx-auto max-w-7xl px-4 py-5 text-center md:px-6 md:py-8 lg:px-8">
            <h2 className={`mb-2 text-white md:mb-3 ${TITLE}`}>{content.ecosystemTitle}</h2>
            <p className="mx-auto max-w-4xl text-base leading-relaxed text-white/90">
              {content.ecosystemText}
            </p>
          </div>
        </div>
      </section>

      <CertificationsSection
        title={content.certificationsTitle}
        subtitle={content.certificationsSubtitle}
        certifications={content.certifications}
        compact
      />

      <section className="bg-brand-orange py-10 text-white md:py-12">
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className={`mb-3 md:mb-4 ${TITLE}`}>{content.ctaTitle}</h2>
            <p className="mb-6 text-base text-white/90">{content.ctaText}</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
              <Link href={routes.contact}>
                <Button variant="primary" size="lg" className="bg-neutral-900 hover:bg-neutral-800">
                  {content.ctaPrimaryLabel}
                </Button>
              </Link>
              <Link href={routes.products}>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white bg-transparent text-white hover:bg-white hover:text-neutral-900 hover:!text-neutral-900"
                >
                  {content.ctaSecondaryLabel}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
