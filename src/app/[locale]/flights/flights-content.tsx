'use client';

import { useState } from 'react';
import {
  Plane,
  ArrowRight,
  Clock,
  MapPin,
  Users,
  ArrowUpDown,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { FLIGHTS, formatVND, type Flight } from '@/data/flights';
import type { DateRange } from 'react-day-picker';

// ─── Sort Options ────────────────────────────────────────────────────────────

type SortBy = 'price' | 'duration' | 'departure';

// ─── Flight Card ─────────────────────────────────────────────────────────────

function FlightCard({ flight }: { flight: Flight }) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-4 md:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Airline */}
          <div className="flex items-center gap-3 md:w-40">
            <img
              src={flight.airlineLogo}
              alt={flight.airline}
              className="size-10 rounded-full"
            />
            <div>
              <p className="font-medium text-sm">{flight.airline}</p>
              <p className="text-xs text-muted-foreground">
                {flight.flightNumber}
              </p>
            </div>
          </div>

          {/* Route */}
          <div className="flex flex-1 items-center gap-3 md:gap-6">
            {/* Departure */}
            <div className="text-center">
              <p className="text-xl font-bold">{flight.departure.time}</p>
              <p className="text-sm font-medium">{flight.departure.code}</p>
              <p className="text-xs text-muted-foreground">
                {flight.departure.city}
              </p>
            </div>

            {/* Duration line */}
            <div className="flex flex-1 flex-col items-center gap-1">
              <p className="text-xs text-muted-foreground">{flight.duration}</p>
              <div className="relative flex w-full items-center">
                <div className="h-px flex-1 bg-border" />
                <Plane className="mx-1 size-4 text-muted-foreground" />
                <div className="h-px flex-1 bg-border" />
              </div>
              <p className="text-xs text-muted-foreground">
                {flight.stops === 0
                  ? 'Direct'
                  : `${flight.stops} stop${flight.stops > 1 ? 's' : ''}${flight.stopCity ? ` (${flight.stopCity})` : ''}`}
              </p>
            </div>

            {/* Arrival */}
            <div className="text-center">
              <p className="text-xl font-bold">{flight.arrival.time}</p>
              <p className="text-sm font-medium">{flight.arrival.code}</p>
              <p className="text-xs text-muted-foreground">
                {flight.arrival.city}
              </p>
            </div>
          </div>

          {/* Price & Action */}
          <div className="flex items-center justify-between gap-4 md:w-48 md:flex-col md:items-end">
            <div className="text-right">
              <p className="text-xl font-bold text-primary">
                {formatVND(flight.price)}
              </p>
              <p className="text-xs text-muted-foreground">{flight.class}</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Button size="sm">Select</Button>
              {flight.seatsLeft <= 10 && (
                <p className="text-xs text-destructive">
                  {flight.seatsLeft} seats left
                </p>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Main Content ────────────────────────────────────────────────────────────

export function FlightsContent() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [sortBy, setSortBy] = useState<SortBy>('price');

  const sortedFlights = [...FLIGHTS].sort((a, b) => {
    if (sortBy === 'price') return a.price - b.price;
    if (sortBy === 'departure') return a.departure.time.localeCompare(b.departure.time);
    // duration: parse "2h 10m" to minutes
    const parseDuration = (d: string) => {
      const h = parseInt(d.match(/(\d+)h/)?.[1] || '0');
      const m = parseInt(d.match(/(\d+)m/)?.[1] || '0');
      return h * 60 + m;
    };
    return parseDuration(a.duration) - parseDuration(b.duration);
  });

  return (
    <>
      {/* Hero */}
      <section className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Book Your Flight
        </h1>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
          Search and compare flights across Vietnam and Southeast Asia.
        </p>
      </section>

      {/* Search Bar */}
      <section>
        <Card>
          <CardContent>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">From</label>
                <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <MapPin className="size-4 text-muted-foreground" />
                  <span>Ho Chi Minh City (SGN)</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">To</label>
                <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <MapPin className="size-4 text-muted-foreground" />
                  <span>Ha Noi (HAN)</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Dates</label>
                <DateRangePicker
                  value={dateRange}
                  onChange={setDateRange}
                  placeholder="Departure – Return"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Passengers</label>
                <div className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <Users className="size-4 text-muted-foreground" />
                  <span>1 Adult</span>
                </div>
              </div>
              <Button className="sm:px-8">
                <Plane className="size-4" />
                Search
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Results */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold">
            {sortedFlights.length} flights found
          </h2>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="size-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Sort by:</span>
            {(['price', 'duration', 'departure'] as SortBy[]).map((option) => (
              <Button
                key={option}
                variant={sortBy === option ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => setSortBy(option)}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {sortedFlights.map((flight) => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      </section>

      {/* Info Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Clock className="size-5 text-primary" />
              Flexible Booking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Free cancellation up to 24 hours before departure on most flights.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ArrowRight className="size-5 text-primary" />
              Best Price Guarantee
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              We compare prices across airlines to get you the best deal.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Plane className="size-5 text-primary" />
              Trusted Airlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Partnered with Vietnam Airlines, Bamboo Airways, VietJet and more.
            </p>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
