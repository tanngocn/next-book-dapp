'use client';

import { useState } from 'react';
import type { DateRange } from 'react-day-picker';
import Autoplay from 'embla-carousel-autoplay';
import { MapPin, Star, Users, Heart } from 'lucide-react';
import { Link } from '@/i18n/routing';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { ROOMS, formatVND, type Room } from '@/data/rooms';
import { LongText } from '@/components/ui/long-text';

// ─── FAQ ─────────────────────────────────────────────────────────────────────

const FAQ_CATEGORIES = [
  {
    id: 'booking',
    label: 'Booking',
    items: [
      {
        q: 'What time is check-in and check-out?',
        a: 'Check-in is from 2:00 PM and check-out is until 12:00 PM. Early check-in and late check-out are available upon request.',
      },
      {
        q: 'How do I modify my booking?',
        a: 'You can modify your booking through the "Booking History" page or by contacting our support team at least 24 hours before check-in.',
      },
      {
        q: 'What is the cancellation policy?',
        a: 'Free cancellation up to 48 hours before check-in. Cancellations within 48 hours will be charged 1 night stay.',
      },
    ],
  },
  {
    id: 'rooms',
    label: 'Rooms & Amenities',
    items: [
      {
        q: 'Is breakfast included?',
        a: 'Yes, a complimentary buffet breakfast is included for all room types. We serve Vietnamese, Asian, and Western cuisine.',
      },
      {
        q: 'Do rooms have Wi-Fi?',
        a: 'Yes, all rooms come with complimentary high-speed Wi-Fi. The password will be provided at check-in.',
      },
      {
        q: 'Are pets allowed?',
        a: 'Small pets (under 10kg) are welcome in select room types with a pet fee of 500,000 VND per night. Please inform us when booking.',
      },
    ],
  },
  {
    id: 'transport',
    label: 'Transport',
    items: [
      {
        q: 'Do you have airport shuttle service?',
        a: 'We offer airport shuttle service for an additional fee. Please contact us at least 24 hours in advance to arrange pickup.',
      },
      {
        q: 'Is there parking available?',
        a: 'Yes, we offer complimentary parking for all guests. Valet parking is also available for 200,000 VND per day.',
      },
    ],
  },
  {
    id: 'payment',
    label: 'Payment',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Visa, MasterCard, MoMo, bank transfer, and cash (VND). A pre-authorization hold may apply at check-in.',
      },
      {
        q: 'Is a deposit required?',
        a: 'A deposit equivalent to the first night is required at booking. The remaining balance is due at check-in.',
      },
      {
        q: 'Can I get a refund?',
        a: 'Refunds are processed within 5-10 business days after an approved cancellation. The refund will be returned to the original payment method.',
      },
    ],
  },
];

// ─── Room Card ───────────────────────────────────────────────────────────────

function RoomCard({ room }: { room: Room }) {
  const [liked, setLiked] = useState(false);

  return (
    <Card className="flex h-full flex-col overflow-hidden py-0">
      <Link href={`/rooms/${room.id}`}>
        <div className="relative">
          <div className="aspect-[3/2] w-full overflow-hidden">
            <img
              src={room.image}
              alt={room.name}
              className="size-full object-cover transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setLiked(!liked);
            }}
            className="absolute top-3 right-3 z-10 rounded-full bg-black/30 p-2 backdrop-blur-sm transition hover:bg-black/50"
          >
            <Heart
              className={`size-4 ${liked ? 'fill-red-500 text-red-500' : 'text-white'}`}
            />
          </button>
        </div>
      </Link>

      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <Link href={`/rooms/${room.id}`} className="min-w-0 flex-1">
            <CardTitle className="text-lg hover:underline">
              <LongText lines={1}>{room.name}</LongText>
            </CardTitle>
          </Link>
          <div className="flex shrink-0 items-center gap-1 text-sm">
            <Star className="size-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{room.rating}</span>
            <span className="text-muted-foreground">({room.reviews})</span>
          </div>
        </div>
        <CardDescription className="flex items-center gap-1">
          <Users className="size-3.5" /> {room.capacity} guests
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="flex flex-wrap gap-1.5">
          {room.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <Separator />

      <CardFooter className="flex items-center justify-between py-4">
        <div>
          <span className="text-lg font-bold">{formatVND(room.price)}</span>
          <span className="text-sm text-muted-foreground"> /night</span>
        </div>
        <Link href={`/rooms/${room.id}`}>
          <Button size="sm">Book Now</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

// ─── FAQ Section ─────────────────────────────────────────────────────────────

function FaqSection() {
  const [activeCategory, setActiveCategory] = useState(FAQ_CATEGORIES[0].id);
  const active = FAQ_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <nav className="flex gap-1 lg:flex-col overflow-x-auto lg:overflow-visible">
          {FAQ_CATEGORIES.map((cat) => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'secondary' : 'ghost'}
              className="justify-start shrink-0"
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
              <Badge variant="outline" className="ml-auto">
                {cat.items.length}
              </Badge>
            </Button>
          ))}
        </nav>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>{active.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {active.items.map((item, i) => (
                <AccordionItem key={i} value={`${activeCategory}-${i}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

// ─── Main Demo ───────────────────────────────────────────────────────────────

export function DemoSection() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();

  return (
    <>
      {/* Hero */}
      <section className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Find Your Perfect Stay
        </h1>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
          Browse our curated selection of rooms and suites for your dream
          vacation.
        </p>
      </section>

      {/* Search Bar */}
      <section>
        <Card>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Destination</label>
                <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <MapPin className="size-4 text-muted-foreground" />
                  <span>Da Nang, Vietnam</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Date Range</label>
                <DateRangePicker
                  value={dateRange}
                  onChange={setDateRange}
                  placeholder="Check-in – Check-out"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Guests</label>
                <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <Users className="size-4 text-muted-foreground" />
                  <span>2 Adults</span>
                </div>
              </div>
              <Button className="sm:px-8">Search</Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Room Cards Grid */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Available Rooms</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.slice(0, 4).map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </section>

      {/* Card Carousel */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold">Featured Rooms</h2>
        <Carousel
          opts={{ loop: true, align: 'start' }}
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          className="mx-12"
        >
          <CarouselContent>
            {ROOMS.map((room) => (
              <CarouselItem
                key={room.id}
                className="basis-full sm:basis-1/2 lg:basis-1/4 [&>*]:h-full"
              >
                <RoomCard room={room} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </section>

      {/* FAQ with Sidebar */}
      <FaqSection />
    </>
  );
}
