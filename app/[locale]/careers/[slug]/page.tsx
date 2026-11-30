import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CareerRole } from '@/components/sections/career-role';
import { getContent } from '@/lib/content';
import { locales, localeMeta, type Locale } from '@/lib/i18n';
import { alternatesFor } from '@/lib/metadata';

type Params = Promise<{ locale: string; slug: string }>;

// Only the positions defined in data/<language>/careers.json exist.
export const dynamicParams = false;

export async function generateStaticParams() {
  const { careers } = await getContent('en');
  return locales.flatMap((locale) => careers.roles.map((role) => ({ locale, slug: role.id })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const { careers, site } = await getContent(locale as Locale);
  const role = careers.roles.find((r) => r.id === slug);
  if (!role) notFound();
  return {
    title: role.title,
    description: role.overview,
    alternates: alternatesFor(locale as Locale, `/careers/${slug}`),
    openGraph: {
      title: `${role.title} | ${site.name}`,
      description: role.summary,
      locale: localeMeta[locale as Locale].ogLocale,
    },
  };
}

export default async function CareerRolePage({ params }: { params: Params }) {
  const { slug } = await params;
  return <CareerRole id={slug} />;
}
