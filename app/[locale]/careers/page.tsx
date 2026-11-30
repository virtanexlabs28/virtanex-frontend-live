import type { Metadata } from 'next';
import { PageHeader } from '@/components/sections/page-header';
import { CareersApply, CareersPerks, CareersRoles } from '@/components/sections/careers-section';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale as Locale, 'careers');
}

export default function CareersPage() {
  return (
    <>
      <PageHeader page="careers" />
      <CareersPerks />
      <CareersRoles />
      <CareersApply />
    </>
  );
}
