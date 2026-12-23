import KongsbergFamilyPage, { getKongsbergHubMetadata } from '@/components/seo/kongsberg-family-page';

export const revalidate = 3600;
export const metadata = getKongsbergHubMetadata('kongsberg-rcu-controllers');

export default async function KongsbergRcuControllersPage() {
  return KongsbergFamilyPage({ hubSlug: 'kongsberg-rcu-controllers' });
}
