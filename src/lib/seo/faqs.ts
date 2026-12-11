import type { SiteSettings } from '@/lib/content-types';
import type { Category } from '@/lib/catalog/types';
import { siteConfig } from '@/lib/seo/metadata';

/**
 * Questions and answers shown on the site and published as FAQPage structured data,
 * so search engines and AI assistants can quote accurate answers about Clair.
 *
 * Every answer uses only facts already published on the site. Contact details,
 * hours and locations come from Site Settings in Sanity, and the product list comes
 * from the catalogue, so they stay current without editing this file.
 */
export interface Faq {
  question: string;
  answer: string;
}

const join = (items: string[]) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

const lower = (s: string) => s.replace(/ Lights?$/i, '').toLowerCase();

function categoryList(categories: Category[], group: 'indoor' | 'outdoor') {
  return categories
    .filter((c) => c.group === group)
    .sort((a, b) => a.order - b.order)
    .map((c) => lower(c.title));
}

export function contactFaqs(settings: SiteSettings): Faq[] {
  const phones = settings.phones.map((p) => p.number);
  const hours = settings.businessHours.join('; ');
  const address = `${settings.address.line1}, ${settings.address.city}, ${settings.address.country}`;

  return [
    {
      question: 'What is the email address for Clair Lighting?',
      answer: `You can email Clair Electronics Limited (Clair Lighting) at ${settings.primaryEmail}${
        settings.secondaryEmail ? ` or ${settings.secondaryEmail}` : ''
      }. You can also use the enquiry form on ${siteConfig.url}/contact.`,
    },
    {
      question: 'What is the phone number for Clair Lighting?',
      answer: `Call Clair Lighting on ${join(phones)}.`,
    },
    {
      question: 'Where is Clair Lighting’s head office?',
      answer: `Clair Electronics Limited’s head office is at ${address}.`,
    },
    {
      question: 'What are Clair Lighting’s business hours?',
      answer: `${hours}.`,
    },
    {
      question: 'How quickly does Clair reply to enquiries?',
      answer:
        'Clair aims to respond to all enquiries within 24 hours on business days. For urgent matters, call the office directly.',
    },
  ];
}

export function generalFaqs(settings: SiteSettings, categories: Category[]): Faq[] {
  const indoor = categoryList(categories, 'indoor');
  const outdoor = categoryList(categories, 'outdoor');
  const range =
    indoor.length || outdoor.length
      ? ` Indoor lights include ${join(indoor)} lights. Outdoor lights include ${join(outdoor)} lights.`
      : '';

  return [
    {
      question: 'What does Clair Electronics do?',
      answer:
        'Clair Electronics Limited (Clair Lighting) makes reliable, energy-efficient lighting and electrical solutions for homes, businesses, industries, institutions and infrastructure projects. Its range covers LED lighting, solar solutions and Tortek by Clair wires and cables.',
    },
    {
      question: 'How long has Clair been in business, and where is it based?',
      answer: `Clair has been in the lighting business since 2006. Its head office is in ${settings.address.city.replace(/\s*-\s*\d+$/, '')}, India.`,
    },
    {
      question: 'What types of LED lights does Clair make?',
      answer: `Clair makes indoor and outdoor LED lighting.${range} The full range, with specifications and datasheets, is at ${siteConfig.url}/products.`,
    },
    {
      question: 'What certifications does Clair have?',
      answer: 'Clair is ISO 9001:2015 certified, and its products are CE certified and RoHS compliant.',
    },
    {
      question: 'What services does Clair offer?',
      answer:
        'Clair offers lighting design consultation, custom lighting solutions, professional installation and technical support. Projects follow five steps: consultation, design, quotation, installation and ongoing support.',
    },
    {
      question: 'Where does Clair have offices?',
      answer: `Clair serves clients from ${join(settings.locations)}.`,
    },
    {
      question: 'How can I get a quote or a product catalogue?',
      answer: `Request a quote through the form at ${siteConfig.url}/contact or email ${settings.primaryEmail}. Product catalogues can be downloaded from ${siteConfig.url}/catalogue.`,
    },
    {
      question: 'Does Clair offer franchise opportunities?',
      answer: `Yes. You can apply to become a Clair franchise partner at ${siteConfig.url}/franchise, and the franchise team will get in touch within 24 to 48 hours.`,
    },
  ];
}
