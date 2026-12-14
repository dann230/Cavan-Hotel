export type RoomCategory = 'suite' | 'room';

export interface HotelRoom {
  id: 'executive-suite' | 'premium-suite' | 'deluxe' | 'standard';
  name: string;
  category: RoomCategory;
  pricePerNight: number;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  image: string;
  images?: string[];
  transitionMode?: 'fade' | 'blend';
  imageClassName?: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface StoryChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  detailLabel: string;
  image: string;
  imageAlt: string;
}

export interface HotelAmenity {
  id: string;
  title: string;
  summary: string;
}

export interface GuestReview {
  id: string;
  author: string;
  source: string;
  rating: 5 | 4 | 3 | 2 | 1;
  quote: string;
  details?: string;
  ownerReply?: string;
}

export const HOTEL_CONTACT = {
  brandName: 'Cavan Hotels',
  tagline: 'Where comfort meets luxury',
  streetAddress: '1, Osemwengie Street, Off Ogunmwenyi Road, Irhirhi',
  postalAddress: '32 Ogunmwenyi Rd, Oka, Benin City 300102, Edo, Nigeria',
  cityRegion: 'Benin City, Edo State',
  email: 'cavanbrics@gmail.com',
  phoneDisplay: '+234 707 147 3105',
  whatsappDigits: '2347071473105',
  checkInOutTime: '12:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=32+Ogunmwenyi+Rd,+Oka,+Benin+City+300102,+Edo,+Nigeria',
};

export const HOTEL_LOGO = '/assets/aistudio/image_5f8da8f4.png';
export const HERO_IMAGE = '/assets/aistudio/image_c2a14e43.png';
export const DINING_BAR_IMAGE = '/assets/aistudio/image_30bfa56b.png';

export const HOTEL_ROOMS: HotelRoom[] = [
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    category: 'suite',
    pricePerNight: 95000,
    sizeSqm: 58,
    bedType: 'King Bed & Salon',
    maxGuests: 2,
    image: '/assets/aistudio/image_0b47c0fa.png',
    images: [
      '/assets/aistudio/image_0b47c0fa.png',
      '/assets/aistudio/image_402224c9.png',
    ],
    transitionMode: 'blend',
    tagline: 'Private living salon with recessed lighting and executive bedroom',
    description:
      'Designed for extended executive stays and celebratory retreats, featuring a dedicated sitting parlor, custom timber furnishings, bespoke king bedroom, and priority room service.',
    highlights: [
      'Separate lounge salon & work desk',
      '24/7 uninterrupted electricity & AC',
      'High-speed fiber WiFi',
      '24-hour premium room service',
    ],
  },
  {
    id: 'premium-suite',
    name: 'Premium Suite',
    category: 'suite',
    pricePerNight: 75000,
    sizeSqm: 44,
    bedType: 'King Bed',
    maxGuests: 2,
    image: '/assets/aistudio/image_83098141.png',
    imageClassName: 'scale-[1.08] origin-right',
    tagline: 'Expansive corner sanctuary with tailored reading lounge',
    description:
      'A calm, generously proportioned suite balancing quiet architectural warmth with a tailored lounge sofa, upholstered armchairs, walnut coffee table, and effortless access to the dining lounge.',
    highlights: [
      'Tailored lounge sofa & sitting area',
      '24/7 uninterrupted electricity & AC',
      'High-speed fiber WiFi',
      'Complimentary 12:00 PM check-in window',
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe',
    category: 'room',
    pricePerNight: 39000,
    sizeSqm: 32,
    bedType: 'Queen Bed',
    maxGuests: 2,
    image: '/assets/aistudio/image_c12b91bf.png',
    images: [
      '/assets/aistudio/image_c12b91bf.png',
      '/assets/aistudio/image_3cf4407d.png',
    ],
    transitionMode: 'blend',
    tagline: 'Warm recessed cove lighting with lounge chair and writing desk',
    description:
      'An inviting retreat tailored for business and leisure travelers alike, featuring warm recessed lighting, a sliding timber doorway, tailored reading chair, and dedicated work desk.',
    highlights: [
      'Queen bed, armchair & writing desk',
      '24/7 uninterrupted electricity & AC',
      'High-speed fiber WiFi',
      'Full access to restaurant & outdoor bar',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    category: 'room',
    pricePerNight: 35000,
    sizeSqm: 26,
    bedType: 'Double Bed',
    maxGuests: 2,
    image: '/assets/aistudio/image_5660d5b7.png',
    imageClassName: 'scale-[1.03] origin-center',
    tagline: 'Warm sunlit room with sliding timber door, vanity mirror & lounge chair',
    description:
      'Thoughtfully appointed with crisp cotton linens, an upholstered lounge chair, sliding wooden bathroom door, vanity console table, and uninterrupted 24/7 power, WiFi, and security.',
    highlights: [
      'Double bed, armchair & vanity console',
      '24/7 uninterrupted electricity & AC',
      'High-speed fiber WiFi',
      '24/7 gated security & concierge',
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'serenity',
    index: '01',
    title: 'Uninterrupted Serenity',
    subtitle: '24/7 Electricity · High-Speed WiFi · 24/7 Security',
    description:
      'Step off Ogunmwenyi Road into a quiet walled sanctuary engineered for complete peace of mind. Redundant 24/7 power keeps every suite cool and illuminated around the clock, while dedicated fiber WiFi and uniformed 24/7 security let you work or rest without distraction.',
    detailLabel: 'Always-on infrastructure & gated calm in Irhirhi',
    image: '/assets/aistudio/image_47f622ae.png',
    imageAlt: 'Cavan Hotels brick and sandstone courtyard exterior framed by tropical greenery in Benin City',
  },
  {
    id: 'culinary',
    index: '02',
    title: 'Culinary & Twilight Lounge',
    subtitle: 'In-House Restaurant · Outdoor Bar · Premium Room Service',
    description:
      'From morning breakfast plates to slow evenings inside our warm dining hall and bar, our kitchen celebrates fresh Edo and continental flavors. Prefer dining in-suite? Premium room service brings every course directly to your door.',
    detailLabel: 'Warm dining lounge, crafted drinks & private room service',
    image: DINING_BAR_IMAGE,
    imageAlt: 'Cavan Hotels restaurant dining room and bar lounge with plush chairs and cove lighting',
  },
  {
    id: 'hospitality',
    index: '03',
    title: 'Tailored Suite Craft',
    subtitle: 'Four Distinct Tiers · 12:00 PM Check-In & Check-Out',
    description:
      'Whether reserving our expansive ₦95,000 Executive Suite or a refined ₦35,000 Standard room, every space is prepared to an exacting standard. Predictable 12:00 PM check-in and check-out hours keep your Benin City itinerary seamless.',
    detailLabel: 'Executive Suite · Premium Suite · Deluxe · Standard',
    image: '/assets/aistudio/image_402224c9.png',
    imageAlt: 'Cavan Hotels Executive Suite bedroom with recessed lighting and custom wooden bed',
  },
];

export const HOTEL_AMENITIES: HotelAmenity[] = [
  {
    id: 'electricity',
    title: '24/7 Electricity',
    summary: 'Uninterrupted round-the-clock power across all suites, lounges, and workspaces.',
  },
  {
    id: 'wifi',
    title: 'High-Speed WiFi',
    summary: 'Reliable property-wide broadband tuned for video calls, streaming, and remote work.',
  },
  {
    id: 'restaurant',
    title: 'Restaurant',
    summary: 'Freshly prepared local Edo specialties and continental dishes served daily.',
  },
  {
    id: 'outdoor-bar',
    title: 'Outdoor Bar',
    summary: 'Relaxed open-air evening lounge with chilled refreshments and crafted drinks.',
  },
  {
    id: 'room-service',
    title: 'Premium Room Service',
    summary: 'Prompt, discreet in-room dining and housekeeping tailored to your schedule.',
  },
  {
    id: 'security',
    title: '24/7 Security',
    summary: 'Controlled compound access, secure parking, and attentive perimeter surveillance.',
  },
];

export const REVIEW_SUMMARY = {
  averageRating: 4.5,
  totalReviews: 32,
  breakdown: [
    {stars: 5, percentage: 75},
    {stars: 4, percentage: 16},
    {stars: 3, percentage: 9},
    {stars: 2, percentage: 0},
    {stars: 1, percentage: 0},
  ],
};

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: '788nnamanic',
    source: 'Tripadvisor',
    rating: 5,
    quote:
      'Hotel is very neat, the housekeeping is on point. I really enjoyed my stay, location is nice, its great value for money. The rooms look great and neat. Constant electricity and water.',
  },
  {
    id: 'rev-2',
    author: 'Mayowa Adesina',
    source: 'Google',
    rating: 5,
    quote:
      'It’s an amazing place to be… A serene environment. You’re always treated like a king.',
    details: 'Vacation · Friends · Rooms 5 · Service 5 · Location 5 · Luxury, Quiet & Great value',
  },
  {
    id: 'rev-3',
    author: 'Esosa Igbineweka',
    source: 'Google',
    rating: 5,
    quote:
      'A home away from home. Beautiful interior with customer centric staff. The 1st hotel I have visited in Benin with more than 10 working channels. Kudos to the Management.',
    ownerReply: 'Thank you!',
  },
  {
    id: 'rev-4',
    author: 'Konrad Chądzyński',
    source: 'Google · Local Guide',
    rating: 5,
    quote:
      'A perfect place to relax. My first hotel in Africa that meets European standards! Clean, tidy, and pleasant. I recommend it!',
    ownerReply: 'Thank you sir and we look forward to welcoming you again.',
  },
  {
    id: 'rev-5',
    author: 'Samson Oshomoh',
    source: 'Google · Local Guide',
    rating: 4,
    quote:
      'Professional services, sumptuous dishes, a few hitches here and there but swiftly attended to.',
    ownerReply: 'Thank you for staying at Cavan, we look forward to welcoming you again.',
  },
  {
    id: 'rev-6',
    author: 'Mercy Preye',
    source: 'Google',
    rating: 5,
    quote: 'A beautiful space in a serene location with a cozy in-house restaurant.',
    ownerReply: 'Thank you!',
  },
  {
    id: 'rev-7',
    author: 'Miracle Itua',
    source: 'Google',
    rating: 5,
    quote: 'Beautiful place.. Good rate.. love the Art.. you are gonna love it.. free WiFi too..',
    ownerReply: 'Thank you, we look forward to having you again.',
  },
  {
    id: 'rev-8',
    author: 'akud0k',
    source: 'Tripadvisor',
    rating: 5,
    quote:
      'I had an excellent stay at the hotel; enjoyable experience, and I will gladly return. Can’t wait to visit again and explore!',
  },
  {
    id: 'rev-9',
    author: 'Asana Garuba',
    source: 'Google',
    rating: 5,
    quote: 'Beautiful place to be.',
    details: 'Business stay',
    ownerReply: 'Thank you.',
  },
  {
    id: 'rev-10',
    author: 'Glenn Ralston',
    source: 'Google · Local Guide',
    rating: 5,
    quote: 'Great place.',
    ownerReply: 'Thank you and we look forward to welcoming you again.',
  },
  {
    id: 'rev-11',
    author: 'ChrixEric Tech',
    source: 'Google',
    rating: 4,
    quote: 'Rooms: 4 · Service: 4.',
  },
  {
    id: 'rev-12',
    author: 'Udofa Wisdom',
    source: 'Google',
    rating: 5,
    quote: 'Awesome.',
    ownerReply: 'Thank you!',
  },
  {
    id: 'rev-13',
    author: 'E E E',
    source: 'Google · Local Guide',
    rating: 3,
    quote: 'Not too bad.',
    ownerReply: 'Thank you!',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function getTomorrowIsoDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function addNightsToDate(isoDate: string, nights: number): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + Math.max(1, nights));
  return date.toISOString().slice(0, 10);
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return 'Select date';
  const [y, m, d] = isoDate.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${HOTEL_CONTACT.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
