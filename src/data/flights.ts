export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  departure: {
    city: string;
    code: string;
    time: string;
  };
  arrival: {
    city: string;
    code: string;
    time: string;
  };
  duration: string;
  stops: number;
  stopCity?: string;
  price: number;
  class: 'Economy' | 'Business' | 'First';
  seatsLeft: number;
  date: string;
}

export const FLIGHTS: Flight[] = [
  {
    id: 'fl-1',
    airline: 'Vietnam Airlines',
    airlineLogo: 'https://placehold.co/40x40/003366/white?text=VN',
    flightNumber: 'VN 182',
    departure: { city: 'Ho Chi Minh City', code: 'SGN', time: '06:00' },
    arrival: { city: 'Ha Noi', code: 'HAN', time: '08:10' },
    duration: '2h 10m',
    stops: 0,
    price: 1850000,
    class: 'Economy',
    seatsLeft: 12,
    date: '2026-03-15',
  },
  {
    id: 'fl-2',
    airline: 'Bamboo Airways',
    airlineLogo: 'https://placehold.co/40x40/006633/white?text=QH',
    flightNumber: 'QH 202',
    departure: { city: 'Ho Chi Minh City', code: 'SGN', time: '09:30' },
    arrival: { city: 'Da Nang', code: 'DAD', time: '10:50' },
    duration: '1h 20m',
    stops: 0,
    price: 1200000,
    class: 'Economy',
    seatsLeft: 24,
    date: '2026-03-15',
  },
  {
    id: 'fl-3',
    airline: 'VietJet Air',
    airlineLogo: 'https://placehold.co/40x40/cc0000/white?text=VJ',
    flightNumber: 'VJ 361',
    departure: { city: 'Ha Noi', code: 'HAN', time: '14:00' },
    arrival: { city: 'Phu Quoc', code: 'PQC', time: '17:30' },
    duration: '3h 30m',
    stops: 1,
    stopCity: 'SGN',
    price: 980000,
    class: 'Economy',
    seatsLeft: 8,
    date: '2026-03-15',
  },
  {
    id: 'fl-4',
    airline: 'Vietnam Airlines',
    airlineLogo: 'https://placehold.co/40x40/003366/white?text=VN',
    flightNumber: 'VN 415',
    departure: { city: 'Da Nang', code: 'DAD', time: '11:45' },
    arrival: { city: 'Ho Chi Minh City', code: 'SGN', time: '13:05' },
    duration: '1h 20m',
    stops: 0,
    price: 1350000,
    class: 'Economy',
    seatsLeft: 18,
    date: '2026-03-16',
  },
  {
    id: 'fl-5',
    airline: 'Bamboo Airways',
    airlineLogo: 'https://placehold.co/40x40/006633/white?text=QH',
    flightNumber: 'QH 115',
    departure: { city: 'Ho Chi Minh City', code: 'SGN', time: '07:15' },
    arrival: { city: 'Nha Trang', code: 'CXR', time: '08:25' },
    duration: '1h 10m',
    stops: 0,
    price: 1100000,
    class: 'Economy',
    seatsLeft: 30,
    date: '2026-03-16',
  },
  {
    id: 'fl-6',
    airline: 'VietJet Air',
    airlineLogo: 'https://placehold.co/40x40/cc0000/white?text=VJ',
    flightNumber: 'VJ 512',
    departure: { city: 'Ha Noi', code: 'HAN', time: '20:00' },
    arrival: { city: 'Da Lat', code: 'DLI', time: '22:00' },
    duration: '2h 00m',
    stops: 0,
    price: 890000,
    class: 'Economy',
    seatsLeft: 5,
    date: '2026-03-16',
  },
  {
    id: 'fl-7',
    airline: 'Vietnam Airlines',
    airlineLogo: 'https://placehold.co/40x40/003366/white?text=VN',
    flightNumber: 'VN 850',
    departure: { city: 'Ho Chi Minh City', code: 'SGN', time: '08:00' },
    arrival: { city: 'Bangkok', code: 'BKK', time: '09:30' },
    duration: '1h 30m',
    stops: 0,
    price: 3200000,
    class: 'Business',
    seatsLeft: 6,
    date: '2026-03-17',
  },
  {
    id: 'fl-8',
    airline: 'Bamboo Airways',
    airlineLogo: 'https://placehold.co/40x40/006633/white?text=QH',
    flightNumber: 'QH 450',
    departure: { city: 'Ha Noi', code: 'HAN', time: '13:00' },
    arrival: { city: 'Ho Chi Minh City', code: 'SGN', time: '15:10' },
    duration: '2h 10m',
    stops: 0,
    price: 1750000,
    class: 'Economy',
    seatsLeft: 15,
    date: '2026-03-17',
  },
];

export function formatVND(amount: number) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
