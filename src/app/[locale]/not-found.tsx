import { useTranslations } from 'next-intl';
import { Container } from '@/components/layout';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <Container as="main" maxWidth="md" className="py-8 md:py-12 lg:py-16 text-center">
      <h1 className="text-6xl md:text-8xl font-bold">{t('heading')}</h1>
      <p className="mt-4 text-muted text-base md:text-lg">
        {t('description')}
      </p>
    </Container>
  );
}
