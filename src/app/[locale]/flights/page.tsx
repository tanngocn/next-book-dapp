import { setRequestLocale } from 'next-intl/server';
import { createMetadata } from '@/config/seo';
import { Container } from '@/components/layout';
import { FlightsContent } from './flights-content';

export async function generateMetadata() {
  return createMetadata({ title: 'Flights', description: 'Search and book flights across Vietnam and Southeast Asia.' });
}

export default async function FlightsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container as="main" maxWidth="xl" className="space-y-12 py-8 md:py-12">
      <FlightsContent />
    </Container>
  );
}
