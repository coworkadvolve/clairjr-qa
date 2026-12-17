import { SiteCertifications } from '@/components/SiteCertifications';
import type { FeaturedProduct } from '@/views/HomePage';
import { HomePageV2 } from '@/views/HomePageV2';
import contentService from '@/lib/content';
import { getCatalog, productPath } from '@/lib/catalog';
import { blurb, sized } from '@/lib/catalog/format';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo/metadata';
import blogService from '@/lib/blog';
import { FaqSection } from '@/components/FaqSection';
import { generalFaqs } from '@/lib/seo/faqs';

export const metadata: Metadata = {
  ...pageMetadata.home,
  title: 'Home (design copy)',
  robots: { index: false, follow: false },
};

/** One product with a photo from each of the largest categories, alternating indoor and outdoor. */
async function getFeaturedProducts(limit = 8): Promise<FeaturedProduct[]> {
  const { categories, products } = await getCatalog();
  const byGroup = (g: string) =>
    categories.filter((c) => c.group === g).sort((a, b) => b.count - a.count);
  const indoor = byGroup('indoor');
  const outdoor = byGroup('outdoor');
  const order = indoor.flatMap((c, i) => [c, outdoor[i]]).filter(Boolean);
  const picked: FeaturedProduct[] = [];
  for (const c of order) {
    const p = products.find((x) => x.primary.slug === c.slug && x.photo);
    if (!p) continue;
    picked.push({
      id: p.slug,
      name: p.name,
      slug: p.slug,
      href: productPath(p),
      category: c.title,
      short_description: blurb(p, c.description.split('. ')[0]),
      image_url: sized(p.photo, 600),
    });
    if (picked.length === limit) break;
  }
  return picked;
}

export default async function Page() {
  const [featuredProducts, testimonials, catalogues, blogPosts, siteSettings, catalog] = await Promise.all([
    getFeaturedProducts().catch(() => []),
    contentService.getTestimonials(),
    contentService.getCatalogues(),
    blogService.getHomepagePosts(),
    contentService.getSiteSettings(),
    getCatalog().catch(() => ({ categories: [], products: [] })),
  ]);

  return (
    <HomePageV2
      initialProducts={featuredProducts}
      testimonials={testimonials}
      catalogues={catalogues}
      blogPosts={blogPosts}
      faqSection={
        <>
          <SiteCertifications />
          <FaqSection
            faqs={generalFaqs(siteSettings, catalog.categories)}
            path="/home-v2"
            intro="Quick answers about Clair Electronics, our lighting range and how to work with us."
          />
        </>
      }
    />
  );
}
