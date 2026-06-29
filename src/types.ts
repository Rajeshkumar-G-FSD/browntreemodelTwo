export interface Review {
  id: string;
  author: string;
  avatarInitials: string;
  rating: number;
  comment: string;
  stayDate: string;
  propertyName: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  image: string;
  category: string;
  rating: number;
  description: string;
  longDescription: string;
  amenities: string[];
  exclusive?: boolean;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyName: string;
  propertyImage: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalCost: number;
  packageAddons: string[];
  status: 'confirmed' | 'cancelled';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  propertyName?: string;
  createdAt: string;
}
