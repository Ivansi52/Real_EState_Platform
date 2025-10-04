import { PropertyType } from '@/types';

export const PROPERTY_TYPES = [
  { value: PropertyType.APARTMENT, label: 'Apartment' },
  { value: PropertyType.HOUSE, label: 'House' },
  { value: PropertyType.COMMERCIAL, label: 'Commercial' },
  { value: PropertyType.LAND, label: 'Land' },
];

export const PROPERTY_FEATURES = [
  'Swimming Pool',
  'Garden',
  'Parking',
  'Balcony',
  'Terrace',
  'Fireplace',
  'Air Conditioning',
  'Heating',
  'Security System',
  'Elevator',
  'Gym',
  'Laundry',
  'Storage',
  'Pet Friendly',
  'Furnished',
  'Unfurnished',
  'New Construction',
  'Renovated',
  'High Ceilings',
  'Hardwood Floors',
];

export const PRICE_RANGES = [
  { label: 'Under $100K', min: 0, max: 100000 },
  { label: '$100K - $250K', min: 100000, max: 250000 },
  { label: '$250K - $500K', min: 250000, max: 500000 },
  { label: '$500K - $750K', min: 500000, max: 750000 },
  { label: '$750K - $1M', min: 750000, max: 1000000 },
  { label: 'Over $1M', min: 1000000, max: undefined },
];

export const BEDROOM_OPTIONS = [
  { label: 'Studio', value: 0 },
  { label: '1 Bedroom', value: 1 },
  { label: '2 Bedrooms', value: 2 },
  { label: '3 Bedrooms', value: 3 },
  { label: '4+ Bedrooms', value: 4 },
];

export const BATHROOM_OPTIONS = [
  { label: '1 Bathroom', value: 1 },
  { label: '1.5 Bathrooms', value: 1.5 },
  { label: '2 Bathrooms', value: 2 },
  { label: '2.5 Bathrooms', value: 2.5 },
  { label: '3+ Bathrooms', value: 3 },
];

export const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
];

export const PAGINATION_LIMITS = [10, 20, 50, 100];

export const DEFAULT_PAGINATION = {
  page: 1,
  limit: 20,
};

export const MAP_DEFAULTS = {
  center: [39.8283, -98.5795], // Center of US
  zoom: 4,
};

export const IMAGE_PLACEHOLDER = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop';