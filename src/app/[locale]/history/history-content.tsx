'use client';

import { useState } from 'react';
import {
  CalendarDays,
  Users,
  MapPin,
  Star,
  Download,
  Eye,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  User,
} from 'lucide-react';
import { Link } from '@/i18n/routing';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useAuthStore } from '@/stores/useAuthStore';
import { formatVND } from '@/data/rooms';

// ─── Types & Mock Data ───────────────────────────────────────────────────────

type BookingStatus = 'confirmed' | 'completed' | 'cancelled' | 'pending';

interface Booking {
  id: string;
  roomName: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nights: number;
  roomPrice: number;
  serviceFee: number;
  total: number;
  status: BookingStatus;
  bookedAt: string;
  location: string;
  rating?: number;
  paymentMethod: string;
}

const BOOKINGS: Booking[] = [
  {
    id: 'BK-2026-001',
    roomName: 'Deluxe Ocean View',
    roomImage: 'https://picsum.photos/seed/room1/600/400',
    checkIn: '2026-03-15',
    checkOut: '2026-03-18',
    guests: 2,
    nights: 3,
    roomPrice: 2500000,
    serviceFee: 375000,
    total: 7875000,
    status: 'confirmed',
    bookedAt: '2026-03-01',
    location: 'Da Nang, Vietnam',
    paymentMethod: 'Visa •••• 4242',
  },
  {
    id: 'BK-2026-002',
    roomName: 'Premium Suite',
    roomImage: 'https://picsum.photos/seed/room2/600/400',
    checkIn: '2026-04-10',
    checkOut: '2026-04-14',
    guests: 4,
    nights: 4,
    roomPrice: 4200000,
    serviceFee: 840000,
    total: 17640000,
    status: 'pending',
    bookedAt: '2026-03-05',
    location: 'Da Nang, Vietnam',
    paymentMethod: 'MoMo •••• 8899',
  },
  {
    id: 'BK-2025-015',
    roomName: 'Honeymoon Villa',
    roomImage: 'https://picsum.photos/seed/room4/600/400',
    checkIn: '2025-12-24',
    checkOut: '2025-12-28',
    guests: 2,
    nights: 4,
    roomPrice: 6800000,
    serviceFee: 1360000,
    total: 28560000,
    status: 'completed',
    bookedAt: '2025-11-20',
    location: 'Da Nang, Vietnam',
    rating: 5,
    paymentMethod: 'Visa •••• 4242',
  },
  {
    id: 'BK-2025-012',
    roomName: 'Family Garden Room',
    roomImage: 'https://picsum.photos/seed/room3/600/400',
    checkIn: '2025-11-01',
    checkOut: '2025-11-03',
    guests: 3,
    nights: 2,
    roomPrice: 1800000,
    serviceFee: 180000,
    total: 3780000,
    status: 'completed',
    bookedAt: '2025-10-15',
    location: 'Da Nang, Vietnam',
    rating: 4,
    paymentMethod: 'MoMo •••• 8899',
  },
  {
    id: 'BK-2025-010',
    roomName: 'Standard Twin',
    roomImage: 'https://picsum.photos/seed/room5/600/400',
    checkIn: '2025-09-20',
    checkOut: '2025-09-22',
    guests: 2,
    nights: 2,
    roomPrice: 1200000,
    serviceFee: 120000,
    total: 2520000,
    status: 'cancelled',
    bookedAt: '2025-09-10',
    location: 'Da Nang, Vietnam',
    paymentMethod: 'Visa •••• 4242',
  },
  {
    id: 'BK-2025-008',
    roomName: 'Executive Penthouse',
    roomImage: 'https://picsum.photos/seed/room6/600/400',
    checkIn: '2025-08-05',
    checkOut: '2025-08-10',
    guests: 6,
    nights: 5,
    roomPrice: 9500000,
    serviceFee: 2375000,
    total: 49875000,
    status: 'completed',
    bookedAt: '2025-07-20',
    location: 'Da Nang, Vietnam',
    rating: 5,
    paymentMethod: 'Visa •••• 4242',
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_CONFIG: Record<
  BookingStatus,
  { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: typeof CheckCircle2 }
> = {
  confirmed: { label: 'Confirmed', variant: 'default', icon: CheckCircle2 },
  completed: { label: 'Completed', variant: 'secondary', icon: CheckCircle2 },
  pending: { label: 'Pending', variant: 'outline', icon: AlertCircle },
  cancelled: { label: 'Cancelled', variant: 'destructive', icon: XCircle },
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// ─── Booking Card ────────────────────────────────────────────────────────────

function BookingCard({
  booking,
  onViewDetail,
}: {
  booking: Booking;
  onViewDetail: (b: Booking) => void;
}) {
  const config = STATUS_CONFIG[booking.status];
  const StatusIcon = config.icon;

  return (
    <Card className="overflow-hidden py-0">
      <div className="flex flex-col sm:flex-row">
        {/* Image */}
        <div className="relative w-full shrink-0 sm:w-48 md:w-56">
          <img
            src={booking.roomImage}
            alt={booking.roomName}
            className="size-full object-cover aspect-[3/2] sm:aspect-auto sm:h-full"
            loading="lazy"
          />
          <Badge
            variant={config.variant}
            className="absolute top-3 left-3 gap-1"
          >
            <StatusIcon className="size-3" />
            {config.label}
          </Badge>
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-lg">{booking.roomName}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-0.5">
                  <MapPin className="size-3.5" />
                  {booking.location}
                </p>
              </div>
              <span className="text-xs text-muted-foreground shrink-0">
                {booking.id}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <CalendarDays className="size-3.5" />
                {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {booking.nights} nights
              </span>
              <span className="flex items-center gap-1">
                <Users className="size-3.5" />
                {booking.guests} guests
              </span>
            </div>

            {booking.rating && (
              <div className="mt-2 flex items-center gap-1">
                {Array.from({ length: booking.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-3.5 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="text-xs text-muted-foreground ml-1">
                  Your rating
                </span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between border-t pt-3">
            <div>
              <span className="text-lg font-bold">{formatVND(booking.total)}</span>
              <span className="text-xs text-muted-foreground ml-1">total</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onViewDetail(booking)}
              >
                <Eye className="size-4" />
                Detail
              </Button>
              {booking.status === 'completed' && !booking.rating && (
                <Button size="sm" variant="secondary">
                  <Star className="size-4" />
                  Review
                </Button>
              )}
              {booking.status === 'confirmed' && (
                <Button size="sm" variant="destructive">
                  <X className="size-4" />
                  Cancel
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ─── Detail Dialog ───────────────────────────────────────────────────────────

function BookingDetailDialog({
  booking,
  open,
  onClose,
}: {
  booking: Booking | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!booking) return null;
  const config = STATUS_CONFIG[booking.status];

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Booking Detail</DialogTitle>
          <DialogDescription>{booking.id}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Room */}
          <div className="flex gap-4">
            <img
              src={booking.roomImage}
              alt={booking.roomName}
              className="size-20 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-semibold">{booking.roomName}</h3>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="size-3.5" />
                {booking.location}
              </p>
              <Badge variant={config.variant} className="mt-1.5">
                {config.label}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Check-in</p>
              <p className="font-medium">{formatDate(booking.checkIn)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Check-out</p>
              <p className="font-medium">{formatDate(booking.checkOut)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Guests</p>
              <p className="font-medium">{booking.guests}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Booked on</p>
              <p className="font-medium">{formatDate(booking.bookedAt)}</p>
            </div>
          </div>

          <Separator />

          {/* Price Breakdown */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>
                {formatVND(booking.roomPrice)} × {booking.nights} nights
              </span>
              <span>
                {formatVND(booking.roomPrice * booking.nights)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Service fee</span>
              <span>{formatVND(booking.serviceFee)}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>{formatVND(booking.total)}</span>
            </div>
          </div>

          <Separator />

          {/* Payment */}
          <div className="text-sm">
            <p className="text-muted-foreground">Payment Method</p>
            <p className="font-medium">{booking.paymentMethod}</p>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button variant="outline" className="flex-1">
              <Download className="size-4" />
              Download Invoice
            </Button>
            {booking.status === 'confirmed' && (
              <Button variant="destructive" className="flex-1">
                <X className="size-4" />
                Cancel Booking
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Stats ───────────────────────────────────────────────────────────────────

function BookingStats({ bookings }: { bookings: Booking[] }) {
  const totalSpent = bookings
    .filter((b) => b.status === 'completed')
    .reduce((s, b) => s + b.total, 0);
  const totalNights = bookings
    .filter((b) => b.status === 'completed')
    .reduce((s, b) => s + b.nights, 0);
  const upcoming = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">Total Bookings</p>
          <p className="text-2xl font-bold">{bookings.length}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">Upcoming</p>
          <p className="text-2xl font-bold">{upcoming}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">Total Nights</p>
          <p className="text-2xl font-bold">{totalNights}</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">Total Spent</p>
          <p className="text-2xl font-bold">{formatVND(totalSpent)}</p>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main ────────────────────────────────────────────────────────────────────

export function HistoryContent() {
  const { isAuthenticated } = useAuthStore();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <User className="size-12 text-muted-foreground" />
        <h1 className="text-2xl font-bold">Sign in required</h1>
        <p className="text-muted-foreground">
          Please sign in to view your booking history.
        </p>
        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const upcoming = BOOKINGS.filter(
    (b) => b.status === 'confirmed' || b.status === 'pending'
  );
  const completed = BOOKINGS.filter((b) => b.status === 'completed');
  const cancelled = BOOKINGS.filter((b) => b.status === 'cancelled');

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold md:text-3xl">Booking History</h1>

      <BookingStats bookings={BOOKINGS} />

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">
            All ({BOOKINGS.length})
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming ({upcoming.length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({completed.length})
          </TabsTrigger>
          <TabsTrigger value="cancelled">
            Cancelled ({cancelled.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6 space-y-4">
          {BOOKINGS.map((b) => (
            <BookingCard
              key={b.id}
              booking={b}
              onViewDetail={setSelectedBooking}
            />
          ))}
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6 space-y-4">
          {upcoming.length === 0 ? (
            <EmptyState message="No upcoming bookings." />
          ) : (
            upcoming.map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                onViewDetail={setSelectedBooking}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6 space-y-4">
          {completed.map((b) => (
            <BookingCard
              key={b.id}
              booking={b}
              onViewDetail={setSelectedBooking}
            />
          ))}
        </TabsContent>

        <TabsContent value="cancelled" className="mt-6 space-y-4">
          {cancelled.length === 0 ? (
            <EmptyState message="No cancelled bookings." />
          ) : (
            cancelled.map((b) => (
              <BookingCard
                key={b.id}
                booking={b}
                onViewDetail={setSelectedBooking}
              />
            ))
          )}
        </TabsContent>
      </Tabs>

      <BookingDetailDialog
        booking={selectedBooking}
        open={!!selectedBooking}
        onClose={() => setSelectedBooking(null)}
      />
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-muted-foreground">
      <CalendarDays className="size-10" />
      <p>{message}</p>
    </div>
  );
}
