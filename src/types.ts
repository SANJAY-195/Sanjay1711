import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  points: number;
  walletBalance: number;
}

export interface Flight {
  id: string;
  airline: string;
  logo: string;
  flightNumber: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: number;
  price: number;
  class: 'Economy' | 'Business' | 'First';
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  images: string[];
  amenities: string[];
  description: string;
  type: 'Hotel' | 'Resort' | 'Villa' | 'Hostel';
}

export interface TravelPackage {
  id: string;
  name: string;
  destination: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  inclusions: string[];
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  description: string;
  bestTime: string;
  category: 'Beach' | 'Mountains' | 'Heritage' | 'Adventure' | 'Spiritual';
  attractions: string[];
}

export interface Booking {
  id: string;
  userId: string;
  type: 'Flight' | 'Hotel' | 'Package';
  item: any;
  passengers: any[];
  totalAmount: number;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
  date: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: string;
  status: 'Success' | 'Failed' | 'Refunded';
  date: string;
}
