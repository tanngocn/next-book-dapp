import { setRequestLocale } from 'next-intl/server';
import { createMetadata } from '@/config/seo';
import { Container } from '@/components/layout';
import { HistoryContent } from './history-content';

export async function generateMetadata() {
  return createMetadata({ title: 'Booking History' });
}

export default async function HistoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container as="main" maxWidth="xl" className="py-8 md:py-12">
      <HistoryContent />
    </Container>
  );
}
