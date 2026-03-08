import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { createMetadata } from '@/config/seo';
import { Container } from '@/components/layout';
import { ROOMS, getRoomById } from '@/data/rooms';
import { RoomDetail } from './detail';

export function generateStaticParams() {
  return ROOMS.map((room) => ({ id: String(room.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const room = getRoomById(Number(id));
  if (!room) return {};

  return createMetadata({
    title: room.name,
    description: room.description,
  });
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const room = getRoomById(Number(id));
  if (!room) notFound();

  return (
    <Container as="main" maxWidth="xl" className="py-8 md:py-12">
      <RoomDetail room={room} />
    </Container>
  );
}
