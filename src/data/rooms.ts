export interface Room {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  capacity: number;
  image: string;
  tags: string[];
  description: string;
  images: string[];
  amenities: string[];
  policies: { label: string; value: string }[];
}

export const ROOMS: Room[] = [
  {
    id: 1,
    name: 'Deluxe Ocean View',
    price: 2500000,
    rating: 4.8,
    reviews: 124,
    capacity: 2,
    image: 'https://picsum.photos/seed/room1/600/400',
    tags: ['Ocean View', 'King Bed', 'Balcony'],
    description:
      'Wake up to stunning ocean views from this spacious deluxe room featuring a private balcony, king-size bed, and modern amenities. The perfect retreat for couples seeking comfort and tranquility.',
    images: [
      'https://picsum.photos/seed/room1a/800/500',
      'https://picsum.photos/seed/room1b/800/500',
      'https://picsum.photos/seed/room1c/800/500',
      'https://picsum.photos/seed/room1d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Mini Bar',
      'Room Service',
      'Ocean View',
      'Private Balcony',
      'King Bed',
      'Smart TV',
      'Safe Box',
      'Hair Dryer',
    ],
    policies: [
      { label: 'Check-in', value: '2:00 PM' },
      { label: 'Check-out', value: '12:00 PM' },
      { label: 'Cancellation', value: 'Free up to 48h before' },
      { label: 'Breakfast', value: 'Included' },
    ],
  },
  {
    id: 2,
    name: 'Premium Suite',
    price: 4200000,
    rating: 4.9,
    reviews: 89,
    capacity: 4,
    image: 'https://picsum.photos/seed/room2/600/400',
    tags: ['Suite', 'Living Room', 'Sea View'],
    description:
      'Experience luxury in our Premium Suite with a separate living area, stunning sea views, and premium furnishings. Ideal for families or guests seeking extra space and elegance.',
    images: [
      'https://picsum.photos/seed/room2a/800/500',
      'https://picsum.photos/seed/room2b/800/500',
      'https://picsum.photos/seed/room2c/800/500',
      'https://picsum.photos/seed/room2d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Mini Bar',
      'Room Service',
      'Sea View',
      'Living Room',
      'King Bed + Sofa Bed',
      'Smart TV x2',
      'Bathtub',
      'Nespresso Machine',
    ],
    policies: [
      { label: 'Check-in', value: '2:00 PM' },
      { label: 'Check-out', value: '12:00 PM' },
      { label: 'Cancellation', value: 'Free up to 48h before' },
      { label: 'Breakfast', value: 'Included for 2' },
    ],
  },
  {
    id: 3,
    name: 'Family Garden Room',
    price: 1800000,
    rating: 4.6,
    reviews: 213,
    capacity: 3,
    image: 'https://picsum.photos/seed/room3/600/400',
    tags: ['Garden View', 'Twin Beds', 'Family'],
    description:
      'A cozy room overlooking our lush tropical garden. Twin beds and a warm atmosphere make this the perfect choice for families with children.',
    images: [
      'https://picsum.photos/seed/room3a/800/500',
      'https://picsum.photos/seed/room3b/800/500',
      'https://picsum.photos/seed/room3c/800/500',
      'https://picsum.photos/seed/room3d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Mini Fridge',
      'Room Service',
      'Garden View',
      'Twin Beds',
      'Smart TV',
      'Safe Box',
      'Hair Dryer',
      'Baby Crib (on request)',
    ],
    policies: [
      { label: 'Check-in', value: '2:00 PM' },
      { label: 'Check-out', value: '12:00 PM' },
      { label: 'Cancellation', value: 'Free up to 24h before' },
      { label: 'Breakfast', value: 'Included' },
    ],
  },
  {
    id: 4,
    name: 'Honeymoon Villa',
    price: 6800000,
    rating: 5.0,
    reviews: 56,
    capacity: 2,
    image: 'https://picsum.photos/seed/room4/600/400',
    tags: ['Private Pool', 'Villa', 'Romantic'],
    description:
      'Our exclusive Honeymoon Villa features a private infinity pool, outdoor shower, and panoramic ocean views. Complete with rose petal turndown service and champagne upon arrival.',
    images: [
      'https://picsum.photos/seed/room4a/800/500',
      'https://picsum.photos/seed/room4b/800/500',
      'https://picsum.photos/seed/room4c/800/500',
      'https://picsum.photos/seed/room4d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Private Pool',
      'Outdoor Shower',
      'Butler Service',
      'King Bed',
      'Smart TV',
      'Jacuzzi',
      'Wine Cooler',
      'Complimentary Champagne',
    ],
    policies: [
      { label: 'Check-in', value: '1:00 PM' },
      { label: 'Check-out', value: '12:00 PM' },
      { label: 'Cancellation', value: 'Free up to 72h before' },
      { label: 'Breakfast', value: 'In-villa breakfast included' },
    ],
  },
  {
    id: 5,
    name: 'Standard Twin',
    price: 1200000,
    rating: 4.3,
    reviews: 310,
    capacity: 2,
    image: 'https://picsum.photos/seed/room5/600/400',
    tags: ['City View', 'Twin Beds', 'Compact'],
    description:
      'A clean, comfortable room with city views and all essential amenities. Great value for budget-conscious travelers who want quality and convenience.',
    images: [
      'https://picsum.photos/seed/room5a/800/500',
      'https://picsum.photos/seed/room5b/800/500',
      'https://picsum.photos/seed/room5c/800/500',
      'https://picsum.photos/seed/room5d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Mini Fridge',
      'City View',
      'Twin Beds',
      'Smart TV',
      'Safe Box',
      'Hair Dryer',
    ],
    policies: [
      { label: 'Check-in', value: '2:00 PM' },
      { label: 'Check-out', value: '12:00 PM' },
      { label: 'Cancellation', value: 'Free up to 24h before' },
      { label: 'Breakfast', value: 'Add-on available' },
    ],
  },
  {
    id: 6,
    name: 'Executive Penthouse',
    price: 9500000,
    rating: 4.9,
    reviews: 28,
    capacity: 6,
    image: 'https://picsum.photos/seed/room6/600/400',
    tags: ['Penthouse', 'Panoramic', 'Luxury'],
    description:
      'The crown jewel of our property. This top-floor penthouse offers 360-degree panoramic views, a private terrace, fully equipped kitchen, and dedicated concierge service.',
    images: [
      'https://picsum.photos/seed/room6a/800/500',
      'https://picsum.photos/seed/room6b/800/500',
      'https://picsum.photos/seed/room6c/800/500',
      'https://picsum.photos/seed/room6d/800/500',
    ],
    amenities: [
      'Free Wi-Fi',
      'Air Conditioning',
      'Full Kitchen',
      'Private Terrace',
      'Concierge',
      'King Bed + 2 Queens',
      'Smart TV x3',
      'Jacuzzi',
      'Wine Cellar',
      'Panoramic View',
      'Dining Area',
      'Washer/Dryer',
    ],
    policies: [
      { label: 'Check-in', value: '1:00 PM' },
      { label: 'Check-out', value: '1:00 PM' },
      { label: 'Cancellation', value: 'Free up to 7 days before' },
      { label: 'Breakfast', value: 'Full breakfast included for all guests' },
    ],
  },
];

export function getRoomById(id: number): Room | undefined {
  return ROOMS.find((r) => r.id === id);
}

export function formatVND(amount: number) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}
