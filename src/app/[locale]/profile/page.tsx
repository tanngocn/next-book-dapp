import { setRequestLocale } from 'next-intl/server';
import { createMetadata } from '@/config/seo';
import { Container } from '@/components/layout';
import { ProfileContent } from './profile-content';

export async function generateMetadata() {
  return createMetadata({ title: 'My Profile' });
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Container as="main" maxWidth="xl" className="py-8 md:py-12">
      <ProfileContent />
    </Container>
  );
}
