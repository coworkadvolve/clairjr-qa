'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, TrendingUp, Download, Quote, Star } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { RequestQuotePopup } from '../components/RequestQuotePopup';
import { CataloguePopup } from '../components/CataloguePopup';
import { routes } from '@/lib/routes';
import type { Catalogue, Testimonial } from '@/lib/content-types';
import type { BlogPost } from '@/lib/blog';
import { BlogCard } from '@/components/BlogCard';
import { HeroBannerSlider } from '@/components/HeroBannerSlider';
import { WinterPopup } from '@/components/WinterPopup';
import { CardCarousel } from '@/components/CardCarousel';
import { CARD_TITLE, DESC, SECTION_PY, TITLE } from '@/lib/ui';

// Featured Products section on the home page; set to false to hide it.
const SHOW_FEATURED_PRODUCTS = true;

export interface FeaturedProduct {
  id: string;
  name: string;
  slug: string;
  href: string;
  category: string;
  short_description: string;
  image_url: string;
}

interface HomePageProps {
  initialProducts: FeaturedProduct[];
  testimonials: Testimonial[];
  catalogues: Catalogue[];
  blogPosts: BlogPost[];
  /** Server-rendered FAQ section, shown just above the closing call to action. */
  faqSection?: ReactNode;
}

const HOME_STATS = [
  { value: '20+', label: 'Years of Lighting Expertise' },
  { value: '50K+', label: 'Projects Completed' },
  { value: '500+', label: 'Channel Partners' },
  { value: '7M+', label: 'Units Annual Manufacturing Capacity' },
];

export function HomePage({ initialProducts, testimonials, catalogues, blogPosts, faqSection }: HomePageProps) {
  const router = useRouter();
  const [quotePopupOpen, setQuotePopupOpen] = useState(false);
  const [cataloguePopupOpen, setCataloguePopupOpen] = useState(false);
  const [selectedProductName, setSelectedProductName] = useState<string>('');

  const products = initialProducts;

  const renderProduct = (product: FeaturedProduct) => (
    <ProductCard
      key={product.id}
      name={product.name}
      shortDescription={product.short_description}
      imageUrl={product.image_url}
      category={product.category}
      slug={product.slug}
      href={product.href}
      onRequestQuote={() => {
        setSelectedProductName(product.name);
        setQuotePopupOpen(true);
      }}
    />
  );


  return (
    <div>
      <HeroBannerSlider onDownloadCatalogue={() => setCataloguePopupOpen(true)} />
      <WinterPopup />

      <Section background="white" paddingClassName="py-6 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {HOME_STATS.map((stat, index) => {
            const dividers = [
              index % 2 === 0 ? 'border-r' : '',
              index < 2 ? 'border-b' : '',
              index < HOME_STATS.length - 1 ? 'md:border-r' : 'md:border-r-0',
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

      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <h2 className={`mb-3 md:mb-6 text-neutral-900 ${TITLE}`}>
              Why Industry Leaders Choose Clair
            </h2>
            <p className={`mb-6 md:mb-8 text-neutral-600 ${DESC}`}>
              With over 20 years of experience, we've become the preferred lighting partner for businesses that demand excellence, reliability, and innovation.
            </p>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 md:gap-x-6 md:gap-y-4">
              {/* [first line, second line] on phones, so every point takes two lines there; one line from md up */}
              {[
                ['In-house', 'Manufacturing'],
                ['Automated SMT', 'Production'],
                ['Dedicated R&D', 'Facility'],
                ['Pan-India Support', 'Network'],
                ['Project Design', 'Assistance'],
                ['Reliable Supply', 'Across India'],
                ['In-house Quality', 'Testing'],
              ].map(([first, second], index) => (
                <div key={index} className="flex gap-2.5 md:gap-3 items-start">
                  <div className="flex-shrink-0 w-2 h-6 flex items-center justify-center">
                    <div className="w-2 h-2 bg-brand-orange rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[0.9375rem] leading-6 text-neutral-900 md:text-lg md:leading-7">
                      <span className="block md:inline">{first}</span> <span className="block md:inline">{second}</span>
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden">
              <img
                src={products[0]?.image_url || '/WELL glass light.webp'}
                alt="Quality lighting"
                className="w-full h-full object-contain p-8 md:p-12"
              />
            </div>
            <div className="absolute -bottom-4 left-3 md:-bottom-6 md:-left-6 bg-white p-4 md:p-6 shadow-xl border border-neutral-100">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-brand-orange" size={28} />
                <div>
                  <div className="text-2xl font-bold text-neutral-900">80%</div>
                  <div className="text-sm text-neutral-600">Energy Savings</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section background="white" paddingClassName={SECTION_PY}>
        <div className="text-center mb-8 md:mb-12">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>
            Industries We Serve
          </h2>
          <p className={`text-neutral-600 max-w-3xl mx-auto ${DESC}`}>
            Trusted lighting solutions across multiple sectors
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 md:gap-6 lg:gap-4 [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
          {[
            {
              title: 'Residential',
              image: '/industries/residential.png'
            },
            {
              title: 'Commercial',
              image: '/industries/commercial.png'
            },
            {
              title: 'Industrial',
              image: '/industries/industrial.png'
            },
            {
              title: 'Infrastructure',
              image: '/industries/infrastructure.png'
            },
            {
              title: 'Hospitality',
              image: '/industries/hospitality.png'
            }
          ].map((industry, index) => (
            <Link 
              href={routes.products}
              key={index} 
              className="relative group overflow-hidden rounded-xl h-[200px] sm:h-[280px] md:h-[400px] lg:h-[360px] cursor-pointer block"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${industry.image})` }}
              ></div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
              
              <div className="absolute inset-0 p-3 sm:p-6 lg:p-4 xl:p-5 flex flex-col justify-end">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-white/70 text-[10px] md:text-[0.75rem] font-semibold tracking-[0.2em] mb-1.5 uppercase">
                      / Industry
                    </p>
                    <h3 className="text-[0.875rem] sm:text-xl lg:text-[0.9375rem] xl:text-[1.0625rem] font-bold text-white uppercase tracking-wider lg:tracking-normal">
                      {industry.title}
                    </h3>
                  </div>
                  
                  <div className="absolute right-3 top-3 sm:right-4 sm:top-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-9 lg:h-9 flex-shrink-0 rounded-full bg-[#f26c4f] flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <ArrowRight className="text-white" size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {SHOW_FEATURED_PRODUCTS && (
      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="text-center mb-8 md:mb-12">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>
            Featured Products
          </h2>
          <p className={`text-neutral-600 max-w-3xl mx-auto ${DESC}`}>
            Discover our premium range of lighting solutions designed for performance, efficiency, and longevity.
          </p>
        </div>

        {products.length === 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-neutral-200 animate-pulse aspect-[3/4] rounded"></div>
            ))}
          </div>
        ) : (
          <>
            {/* Phones and tablets: the first four products, no slider */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 lg:hidden">
              {products.slice(0, 4).map((product) => renderProduct(product))}
            </div>
            {/* Desktop: slider, four products per view */}
            <div className="hidden lg:block">
              <CardCarousel label="Featured products" desktopPerView={4}>
                {products.map((product) => renderProduct(product))}
              </CardCarousel>
            </div>
          </>
        )}

        <div className="text-center mt-8 md:mt-12">
          <Link href={routes.products}>
            <Button
              variant="secondary"
              size="lg"
            >
              View All Products
            </Button>
          </Link>
        </div>
      </Section>
      )}


      <Section background="white" className="overflow-x-clip" paddingClassName={SECTION_PY}>
        <div className="text-center mb-4 md:mb-8">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>
            Dealer Network
          </h2>
          <p className={`text-neutral-600 max-w-3xl mx-auto ${DESC}`}>
            Trusted by leading dealers and distributors across India
          </p>
        </div>

        <div className="relative overflow-hidden py-4 md:py-8 w-[100vw] left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <style dangerouslySetInnerHTML={{ __html: `
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes marquee-reverse {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            .animate-marquee {
              animation: marquee 35s linear infinite;
              display: flex;
              width: max-content;
            }
            .animate-marquee-reverse {
              animation: marquee-reverse 35s linear infinite;
              display: flex;
              width: max-content;
            }
            .animate-marquee:hover, .animate-marquee-reverse:hover {
              animation-play-state: paused;
            }
          `}} />

          {[
            // Row 1
            ["dom_ACME Solar logo.png","dom_Clariant_logo.jpeg","dom_evercrest_projects_logo.jpeg","dom_Greenko-logo.jpg","dom_India Glycols Ltd.jpg","dom_Maheshwari Mining Logo.png","dom_NPCL logo.png","dom_Renew Power Logo.png","dom_Tata Power Logo.png","exp_Airtel Africa logo.jpg","exp_IET Logo.jpeg","exp_Nam-Theun-2 logo.png","exp_Royal Power Logo.avif","exp_sompower Logo.png","Picture1.png","Picture13.png","Picture17.png","Picture20.png","Picture24.png","Picture28.png","Picture31.png","Picture5.png","Picture9.png"],
            // Row 2
            ["dom_Amplus Solar.webp","dom_DCM Logo.png","dom_Flovel logo.jpg","dom_H&M-Logo.jpg","dom_jkumar logo.png","dom_Moglix Logo.png","dom_OMC Power.jpg","dom_SK-Khetan-Logo.png","dom_tectural logo.avif","exp_chilime seti logo.png","exp_Infra International DMCC.jpg","exp_neoEast-logo.png","exp_Rusoma Falls Logo.png","exp_Spiro logo.png","Picture10.png","Picture14.png","Picture18.png","Picture21.png","Picture25.png","Picture29.png","Picture32.png","Picture6.png"],
            // Row 3
            ["dom_Andritz Hydro.jpg","dom_DE Logo.jpeg","dom_GE Vernova.png","dom_HZL_Logo.png","dom_JSPL Logo.png","dom_Motorola logo.png","dom_Pentaflo logo.png","dom_SRF Logo.png","dom_Vedanta Logo.png","exp_Fabrimetal Senegal Logo.png","exp_Jindal Logo.jpeg","exp_NT1PC logo.png","exp_Rusomo Power Logo.png","exp_TCI Sanmar Logo.png","Picture11.png","Picture15.png","Picture19.png","Picture22.png","Picture26.png","Picture3.png","Picture33.png","Picture7.png"],
            // Row 4
            ["dom_Angelique International logo.png","dom_Dilip Buildcon Limited Logo.png","dom_Gentari Renewables.webp","dom_IMFA Logo.png","dom_JSW Logo.jpg","dom_Nelion Export logo.jpg","dom_Protonix-Logo-1024x262.png","dom_Sunflag Steel.png","dom_Ztric Logo.jpg","exp_Fura Gems Logo.png","exp_Keryas Paper Logo.webp","exp_Rawabi_Logo.png","exp_Rwanda Agriculture board.jpg","exp_The Phongsubthavy logo.png","Picture12.png","Picture16.png","Picture2.png","Picture23.png","Picture27.jpg","Picture30.png","Picture4.png","Picture8.png"]
          ].map((row, rowIndex) => (
            <div key={rowIndex} className="flex mb-4 md:mb-8 overflow-hidden w-full">
              <div className={`flex gap-8 md:gap-16 items-center px-4 md:px-8 ${rowIndex % 2 === 0 ? 'animate-marquee' : 'animate-marquee-reverse'}`}>
                {/* Double the row items for seamless looping */}
                {[...row, ...row].map((logo, index) => (
                  <div key={index} className="flex-shrink-0 w-24 h-14 md:w-32 md:h-24 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img 
                      src={`/dealers/${logo}`} 
                      alt="Dealer Logo" 
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>


      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="bg-gradient-to-br from-brand-orange to-brand-orange-dark text-white p-6 md:p-12 rounded-lg">
            <Download className="mb-4 md:mb-6 h-9 w-9 md:h-12 md:w-12" />
            <h2 className={`mb-3 md:mb-4 ${TITLE}`}>
              Download Product Catalogue
            </h2>
            <p className={`mb-6 md:mb-8 text-white/90 ${DESC}`}>
              Explore our complete range of lighting solutions with detailed specifications, applications, and technical data.
            </p>
            <ul className="space-y-2 md:space-y-3 mb-6 md:mb-8">
              {[
                'Complete product specifications',
                'Technical drawings and dimensions',
                'Installation guidelines',
                'Energy efficiency data',
                'Application examples'
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Button
              variant="outline"
              size="lg"
              className="w-full justify-center whitespace-nowrap sm:w-auto bg-white border-white text-brand-orange hover:bg-brand-orange hover:text-white hover:border-brand-orange shadow-lg"
              onClick={() => setCataloguePopupOpen(true)}
            >
              <Download className="mr-2" size={20} />
              Download Catalogue (PDF)
            </Button>
          </div>

          <div>
            <h3 className={`mb-4 md:mb-6 font-bold ${CARD_TITLE}`}>What's Inside?</h3>
            <div className="space-y-4">
              {[
                {
                  title: 'Product Categories',
                  description: 'Browse through Commercial, Industrial, Office, General, and Decorative lighting solutions'
                },
                {
                  title: 'Technical Specifications',
                  description: 'Detailed electrical, photometric, and dimensional data for all products'
                },
                {
                  title: 'Installation Guides',
                  description: 'Step-by-step instructions with diagrams for proper installation'
                },
                {
                  title: 'Case Studies',
                  description: 'Real-world applications and success stories from various industries'
                }
              ].map((item, index) => (
                <div key={index} className="border-l-4 border-brand-orange pl-4 py-2">
                  <h4 className="font-semibold text-neutral-900 mb-1">{item.title}</h4>
                  <p className={`text-neutral-600 ${DESC}`}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {blogPosts.length > 0 && (
        <Section background="white" paddingClassName={SECTION_PY}>
          <div className="mb-8 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end md:gap-6">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange md:mb-3 md:text-base">Clair Insights</p>
              <h2 className={`text-neutral-900 ${TITLE}`}>Latest lighting guides</h2>
              <p className={`mt-3 max-w-2xl text-neutral-600 ${DESC}`}>Practical thinking to help you plan efficient, comfortable and dependable lighting.</p>
            </div>
            <Link href={routes.blog} className="inline-flex items-center gap-2 font-semibold text-brand-orange">View all articles <ArrowRight size={18} /></Link>
          </div>
          <CardCarousel label="Latest lighting guides">
            {blogPosts.map((post) => <BlogCard key={post.id} post={post} compact />)}
          </CardCarousel>
        </Section>
      )}

      <Section background="gray" paddingClassName={SECTION_PY}>
        <div className="text-center mb-8 md:mb-12">
          <h2 className={`mb-3 text-neutral-900 ${TITLE}`}>
            What Our Clients Say
          </h2>
          <p className={`text-neutral-600 max-w-3xl mx-auto ${DESC}`}>
            Trusted by leading organizations across industries
          </p>
        </div>

        <CardCarousel label="What our clients say">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="flex w-full flex-col bg-white p-5 md:p-8 border border-neutral-200 shadow-sm">
              <div className="flex gap-1 mb-3 md:mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="text-brand-orange fill-brand-orange" size={18} />
                ))}
              </div>
              <Quote className="text-brand-orange/20 mb-3 md:mb-4" size={28} />
              <p className={`flex-1 text-neutral-700 mb-5 md:mb-6 ${DESC}`}>{testimonial.content}</p>
              <div className="border-t border-neutral-200 pt-4">
                <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                <div className="text-sm text-neutral-600">{testimonial.title}</div>
                <div className="text-sm text-brand-orange">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </CardCarousel>
      </Section>

      {faqSection}

      <Section background="dark" paddingClassName="py-10 md:py-12">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className={`mb-3 md:mb-4 ${TITLE}`}>
            Ready to Transform Your Space?
          </h2>
          <p className={`mb-6 text-neutral-400 ${DESC}`}>
            Get in touch with our lighting experts for a customized solution tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href={routes.contact}>
              <Button
                variant="primary"
                size="lg"
              >
                Request a Quote
              </Button>
            </Link>
            <Link href={routes.catalogue}>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-white/30 text-white hover:bg-white hover:text-neutral-900"
              >
                Browse Catalog
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      <RequestQuotePopup
        isOpen={quotePopupOpen}
        onClose={() => setQuotePopupOpen(false)}
        productName={selectedProductName}
      />
      <CataloguePopup
        isOpen={cataloguePopupOpen}
        onClose={() => setCataloguePopupOpen(false)}
        catalogues={catalogues}
        onBrowseFull={() => {
          setCataloguePopupOpen(false);
          router.push(routes.catalogue);
        }}
      />
    </div>
  );
}
