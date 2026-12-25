export type RouteId = 'home' | 'menu' | 'catering' | 'shop' | 'story' | 'contact';

export type MenuTab = 'dinner' | 'beverages';

export type DietaryTag = 'Vegetarian' | 'Gluten-Free Option' | 'Contains Nuts' | 'House Favorite';

export interface MenuItem {
  id: string;
  name: string;
  category:
    | 'Great Beginnings'
    | 'Homemade Soups'
    | 'Fresh Salads'
    | 'Handcrafted Pasta'
    | 'House Entrées'
    | 'Desserts';
  description: string;
  price: number;
  dietary: DietaryTag[];
  image?: string;
  imageAlt?: string;
}

export interface BeverageItem {
  id: string;
  name: string;
  category: 'Sangria & Cocktails' | 'Wine by the Glass' | 'Beer & Cider' | 'Zero-Proof & Coffee';
  description: string;
  price: number;
  bottlePrice?: number;
  note?: string;
}

export interface ShopProduct {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  compareAtPrice?: number;
  unit: string;
  description: string;
  inStock: boolean;
  isDigital?: boolean;
  badge?: string;
  ingredients?: string[];
  details: string[];
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  categoryLabel: string;
  image?: string;
}

export interface ReservationRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: 'Dining Room' | 'Bar & Lounge' | 'No Preference';
  notes: string;
  createdAt: string;
}

export interface CateringQuoteRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  eventDate: string;
  eventTime: string;
  guests: number;
  serviceStyle: 'Drop-off Setup' | 'Full-Service Staffed' | 'Private Dining Room';
  selectedItems: string[];
  notes: string;
  createdAt: string;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  fulfillment: 'Midtown Pickup' | 'Shipping';
  address?: string;
  total: number;
  itemCount: number;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}
