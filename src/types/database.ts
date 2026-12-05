export type CarStatus = 'available' | 'sold';

export const FUEL_TYPES = ['Petrol', 'Diesel', 'Hybrid', 'Electric'] as const;
export const TRANSMISSIONS = ['Automatic', 'Manual'] as const;
export const CONDITIONS = [
  'Brand New',
  'Foreign Used',
  'Slightly Used',
  'Reconditioned',
] as const;

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  condition: string;
  description: string;
  features: string[];
  images: string[];
  status: CarStatus;
  created_at: string;
}

export interface CarInput {
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  color: string;
  condition: string;
  description: string;
  features: string[];
  images: string[];
  status: CarStatus;
}

export interface Inquiry {
  id: string;
  car_id: string | null;
  name: string;
  phone: string;
  email: string;
  message: string;
  created_at: string;
}

export interface InquiryWithCar extends Inquiry {
  cars?: {
    id: string;
    make: string;
    model: string;
    year: number;
  } | null;
}

export function formatETB(amount: number | string): string {
  const numeric = typeof amount === 'string' ? Number(amount) : amount;
  if (!Number.isFinite(numeric)) {
    return 'ETB 0';
  }
  return `ETB ${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(numeric)}`;
}

export function formatMileage(mileage: number | string): string {
  const numeric = typeof mileage === 'string' ? Number(mileage) : mileage;
  if (!Number.isFinite(numeric)) {
    return '0 km';
  }
  return `${new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(numeric)} km`;
}

export function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function isSafeImageUrl(url: string | undefined | null): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
