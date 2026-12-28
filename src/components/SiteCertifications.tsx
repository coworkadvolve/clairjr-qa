import contentService from '@/lib/content';
import { CertificationsSection } from './CertificationsSection';

/** Server component: the About page's certifications, with the same content source (Sanity or local data). */
export async function SiteCertifications({ compact = false }: { compact?: boolean } = {}) {
  const about = await contentService.getAboutPage();
  return (
    <CertificationsSection
      title={about.certificationsTitle}
      subtitle={about.certificationsSubtitle}
      certifications={about.certifications}
      compact={compact}
    />
  );
}
