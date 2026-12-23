import KongsbergFamilyPage, { getKongsbergHubMetadata } from '@/components/seo/kongsberg-family-page';

export const revalidate = 3600;
export const metadata = getKongsbergHubMetadata('kongsberg-rio-420-modules');

export default async function KongsbergRio420Page() {
  return KongsbergFamilyPage({ hubSlug: 'kongsberg-rio-420-modules' });
}
