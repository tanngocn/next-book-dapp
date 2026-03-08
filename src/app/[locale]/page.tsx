import { getTranslations, setRequestLocale } from 'next-intl/server';
import { createMetadata } from '@/config/seo';
import { Container } from '@/components/layout';
import { DemoSection } from './demo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  return createMetadata({
    title: t('title'),
    description: t('description'),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container as="main" maxWidth="xl" className="space-y-12 py-8 md:py-12">
      <DemoSection />
    </Container>
  );
}
