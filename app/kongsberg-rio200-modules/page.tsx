import KongsbergFamilyPage, { getKongsbergHubMetadata } from '@/components/seo/kongsberg-family-page';

export const revalidate = 3600;
export const metadata = getKongsbergHubMetadata('kongsberg-rio200-modules');

export default async function KongsbergRio200Page() {
  return KongsbergFamilyPage({ hubSlug: 'kongsberg-rio200-modules' });
}
