'use client';

import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import {
  Star,
  Users,
  Heart,
  ChevronLeft,
  Check,
} from 'lucide-react';
import { Link } from '@/i18n/routing';
import { ShareDialog } from '@/components/common/ShareDialog';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from '@/components/ui/carousel';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { formatVND, ROOMS, type Room } from '@/data/rooms';

// ─── Image Gallery ───────────────────────────────────────────────────────────

function ImageGallery({ images, name }: { images: string[]; name: string }) {
  return (
    <Carousel opts={{ loop: true }} className="mx-10">
      <CarouselContent>
        {images.map((src, i) => (
          <CarouselItem key={i}>
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl">
              <img
                src={src}
                alt={`${name} - ${i + 1}`}
                className="size-full object-cover"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <CarouselDots />
    </Carousel>
  );
}

// ─── Booking Card ────────────────────────────────────────────────────────────

function BookingCard({ room }: { room: Room }) {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(1);

  const nights =
    dateRange?.from && dateRange?.to
      ? Math.ceil(
          (dateRange.to.getTime() - dateRange.from.getTime()) / 86400000
        )
      : 0;

  const total = nights * room.price;

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold">{formatVND(room.price)}</span>
          <span className="text-sm text-muted-foreground">/ night</span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Star className="size-4 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{room.rating}</span>
          <span className="text-muted-foreground">
            · {room.reviews} reviews
          </span>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Dates</label>
          <DateRangePicker
            value={dateRange}
            onChange={setDateRange}
            placeholder="Check-in – Check-out"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Guests</label>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setGuests(Math.max(1, guests - 1))}
              disabled={guests <= 1}
            >
              −
            </Button>
            <span className="w-8 text-center font-medium">{guests}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setGuests(Math.min(room.capacity, guests + 1))}
              disabled={guests >= room.capacity}
            >
              +
            </Button>
            <span className="text-sm text-muted-foreground">
              max {room.capacity}
            </span>
          </div>
        </div>

        {nights > 0 && (
          <>
            <Separator />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>
                  {formatVND(room.price)} × {nights} nights
                </span>
                <span>{formatVND(total)}</span>
              </div>
              <div className="flex justify-between">
                <span>Service fee</span>
                <span>{formatVND(Math.round(total * 0.05))}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-base">
                <span>Total</span>
                <span>{formatVND(total + Math.round(total * 0.05))}</span>
              </div>
            </div>
          </>
        )}

        <Button className="w-full" size="lg" disabled={nights === 0}>
          {nights > 0 ? 'Reserve' : 'Select dates'}
        </Button>
      </CardContent>
    </Card>
  );
}

// ─── Related Rooms ───────────────────────────────────────────────────────────

function RelatedRooms({ currentId }: { currentId: number }) {
  const related = ROOMS.filter((r) => r.id !== currentId).slice(0, 4);

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">You might also like</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((room) => (
          <Link key={room.id} href={`/rooms/${room.id}`}>
            <Card className="overflow-hidden py-0 transition-shadow hover:shadow-md">
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="size-full object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <CardContent className="py-4">
                <h3 className="font-semibold">{room.name}</h3>
                <div className="mt-1 flex items-center gap-1 text-sm">
                  <Star className="size-3.5 fill-yellow-400 text-yellow-400" />
                  <span>{room.rating}</span>
                  <span className="text-muted-foreground">
                    ({room.reviews})
                  </span>
                </div>
                <p className="mt-2 font-bold">
                  {formatVND(room.price)}
                  <span className="text-sm font-normal text-muted-foreground">
                    {' '}
                    /night
                  </span>
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ─── Main Detail ─────────────────────────────────────────────────────────────

export function RoomDetail({ room }: { room: Room }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="space-y-10">
      {/* Back + Title */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ChevronLeft className="size-4" />
          Back to rooms
        </Link>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">{room.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Star className="size-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-foreground">
                  {room.rating}
                </span>
                <span>· {room.reviews} reviews</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1">
                <Users className="size-4" />
                {room.capacity} guests
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLiked(!liked)}
            >
              <Heart
                className={`size-4 ${liked ? 'fill-red-500 text-red-500' : ''}`}
              />
              Save
            </Button>
            <ShareDialog
              title={room.name}
              description={room.description}
            />
          </div>
        </div>
      </div>

      {/* Gallery */}
      <ImageGallery images={room.images} name={room.name} />

      {/* Content + Booking Sidebar */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_380px]">
        {/* Left Content */}
        <div className="space-y-8">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {room.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-xl font-semibold mb-3">About this room</h2>
            <p className="text-muted-foreground leading-relaxed">
              {room.description}
            </p>
          </div>

          <Separator />

          {/* Amenities */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Amenities</h2>
            <div className="grid grid-cols-2 gap-3">
              {room.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-green-500" />
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Policies */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Policies</h2>
            <div className="grid grid-cols-2 gap-4">
              {room.policies.map((policy) => (
                <div key={policy.label}>
                  <p className="text-sm font-medium">{policy.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {policy.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Booking Card */}
        <div>
          <BookingCard room={room} />
        </div>
      </div>

      <Separator />

      {/* Related Rooms */}
      <RelatedRooms currentId={room.id} />
    </div>
  );
}
