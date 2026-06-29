import { Property, Review } from './types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'bali-sanctuary',
    name: 'Bali Sanctuary',
    location: 'Ubud, Indonesia',
    pricePerNight: 850,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80',
    category: 'Forest',
    rating: 4.9,
    description: 'A serene luxury villa nestled in the lush, terraced rice paddies of Ubud, Bali.',
    longDescription: 'Immerse yourself in a private oasis designed to dissolve stress. This villa is crafted using native teak and volcanic stone, offering seamless indoor-outdoor living, private infinity pool looking over the sacred valley, and a dedicated personal butler. Every morning begins with organic fruits and wellness teas served on your floating pool deck.',
    amenities: ['Infinity Pool', 'Private Spa Gazebo', 'Personal Butler', 'Yoga & Meditation Pavilion', 'Outdoor Rainforest Shower', 'Gourmet Organic Kitchen']
  },
  {
    id: 'alpine-retreat',
    name: 'Alpine Retreat',
    location: 'Zermatt, Switzerland',
    pricePerNight: 1200,
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?auto=format&fit=crop&w=1200&q=80',
    category: 'Mountain',
    rating: 5.0,
    exclusive: true,
    description: 'A high-end modern chalet perched on a snowy mountain edge in the Swiss Alps.',
    longDescription: 'Step into unparalleled alpine sophistication. Featuring expansive floor-to-ceiling glass looking directly out onto the majestic Matterhorn, this sanctuary fuses modern minimalist design with cozy fireplace hearths. Pamper yourself in the private geothermal hot tub on the open terrace or sample vintage vintages from the in-villa wine vault.',
    amenities: ['Matterhorn Views', 'Geothermal Hot Tub', 'In-villa Wine Vault', 'Bespoke Stone Fireplace', 'Private Chef Services', 'Ski-in / Ski-out Access']
  },
  {
    id: 'maldives-atoll',
    name: 'Maldives Atoll',
    location: 'Baa Atoll, Maldives',
    pricePerNight: 1500,
    image: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80',
    category: 'Beach',
    rating: 4.9,
    description: 'An ultra-luxurious overwater bungalow in the Maldives at sunset.',
    longDescription: 'Live directly above the vibrant marine ecosystem of Baa Atoll. Designed with fluid organic curves, this overwater villa features glass floor viewing panels, a private freshwater lap pool, and slide access into the crystalline turquoise lagoon. Unwind to the rhythmic sounds of the Indian Ocean as you view the sunset from a suspended hammock.',
    amenities: ['Glass Floor Panels', 'Water Slide', 'Lagoon Hammock', 'Freshwater Lap Pool', 'Private Marine Biologist Tour', 'Sunset Viewing Deck']
  },
  {
    id: 'rajasthan-heritage',
    name: 'Rajasthan Heritage',
    location: 'Jaipur, India',
    pricePerNight: 950,
    image: 'https://images.unsplash.com/photo-1585983224974-084a8e065e76?auto=format&fit=crop&w=1200&q=80',
    category: 'Heritage',
    rating: 4.8,
    description: 'A beautifully restored royal heritage palace resort in the heart of Jaipur.',
    longDescription: 'A sanctuary fit for royalty. Resurrecting centuries of heritage architecture, this palace offers hand-carved arches, opulent courtyards, and beautiful fountain-filled gardens. Indulge in traditional Ayurvedic healing therapies or partake in a candlelight dinner served under the historic starlit skies with live local classical sitar sessions.',
    amenities: ['Historic Palace Rooms', 'Ayurvedic Wellness Spa', 'Royal Courtyard Dining', 'Private Sitar Performance', 'Hand-crafted Bath Rituals', 'Vintage Car Tour']
  },
  {
    id: 'redwood-treehouse',
    name: 'Redwood Treehouse',
    location: 'Big Sur, USA',
    pricePerNight: 750,
    image: 'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?auto=format&fit=crop&w=1200&q=80',
    category: 'Forest',
    rating: 4.8,
    description: 'A cozy minimalist glass lodge elevated in the towering Redwood canopy of Big Sur.',
    longDescription: 'Suspend your senses high above the forest floor. Surrounded by ancient towering redwoods, this glass and cedar structure offers premium comfort while keeping you intimately connected to the earth. Watch the coastal mist roll in through skylights, soak in the Japanese wood soaking tub, or walk our private, silent trail networks.',
    amenities: ['Canopy Suspension Deck', 'Japanese Wood Soaking Tub', 'Stargazing Skylights', 'Private Forest Trails', 'Organic Herb Garden', 'Silent Workspace']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Eleanor Vance',
    avatarInitials: 'EV',
    rating: 5,
    comment: 'A truly transformative experience. The absolute silence, broken only by the rustling of ancient trees, provided the restorative stillness we were desperately seeking. The architecture is stunning.',
    stayDate: 'June 2026',
    propertyName: 'Alpine Retreat'
  },
  {
    id: 'rev-2',
    author: 'James Thornton',
    avatarInitials: 'JT',
    rating: 5,
    comment: 'The attention to detail is staggering. The staff anticipated our needs before we even articulated them. It felt less like a hotel and more like being a guest at an exclusive private estate.',
    stayDate: 'May 2026',
    propertyName: 'Bali Sanctuary'
  },
  {
    id: 'rev-3',
    author: 'Maria & Tom',
    avatarInitials: 'MT',
    rating: 5,
    comment: 'We brought our golden retriever, and the pet-friendly amenities were better than what humans get at standard hotels. The heritage dining was exquisite. We will return.',
    stayDate: 'April 2026',
    propertyName: 'Rajasthan Heritage'
  }
];

export interface LuxuryPackage {
  id: string;
  name: string;
  price: number;
  description: string;
}

export const LUXURY_PACKAGES: LuxuryPackage[] = [
  {
    id: 'transfer',
    name: 'Helicopter / Private Jet Transfer',
    price: 450,
    description: 'Arrive in ultimate comfort and privacy via private helicopter transfer directly to our helipad.'
  },
  {
    id: 'sommelier',
    name: 'In-Villa Personal Sommelier',
    price: 250,
    description: 'Private curation of local and vintage wines, matched beautifully to your tastes and dinner menu.'
  },
  {
    id: 'spa',
    name: 'Bespoke Wellness & Spa Package',
    price: 300,
    description: 'Daily in-room 90-minute massage, private daily yoga instructor, and premium aromatherapy bath rituals.'
  },
  {
    id: 'chef',
    name: 'Personal Michelin-starred Chef',
    price: 400,
    description: 'Your own private chef for all lunches and dinners, preparing personalized farm-to-table menus.'
  }
];
