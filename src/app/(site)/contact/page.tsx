import { SiteCertifications } from '@/components/SiteCertifications';
import { ContactPage } from '@/views/ContactPage';
import contentService from '@/lib/content';
import { JsonLd, localBusinessJsonLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';
import { FaqSection } from '@/components/FaqSection';
import { contactFaqs } from '@/lib/seo/faqs';

export const metadata = pageMetadata.contact;

export default async function Page() {
  const siteSettings = await contentService.getSiteSettings();

  return (
    <>
      <JsonLd data={localBusinessJsonLd(siteSettings)} />
      <ContactPage />
      <SiteCertifications />
      <FaqSection faqs={contactFaqs(siteSettings)} path="/contact" title="Contact FAQs" />
    </>
  );
}
