'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PropertyFilters } from '@/types';
import { PROPERTY_TYPES, BEDROOM_OPTIONS, BATHROOM_OPTIONS } from '@/utils/constants';
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  HomeIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline';

interface SearchFormProps {
  initialFilters?: PropertyFilters;
  onSearch?: (filters: PropertyFilters) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ initialFilters = {}, onSearch }) => {
  const router = useRouter();
  const [filters, setFilters] = useState<PropertyFilters>({
    search: '',
    city: '',
    type: undefined,
    bedrooms: undefined,
    bathrooms: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    ...initialFilters,
  });

  const handleInputChange = (field: keyof PropertyFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Remove empty values
    const cleanFilters = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => 
        value !== undefined && value !== '' && value !== null
      )
    );

    if (onSearch) {
      onSearch(cleanFilters);
    } else {
      // Navigate to properties page with filters
      const searchParams = new URLSearchParams();
      Object.entries(cleanFilters).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach(item => searchParams.append(key, item));
        } else {
          searchParams.append(key, value.toString());
        }
      });
      
      router.push(`/properties?${searchParams.toString()}`);
    }
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      city: '',
      type: undefined,
      bedrooms: undefined,
      bathrooms: undefined,
      minPrice: undefined,
      maxPrice: undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search Location */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <div className="relative">
            <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="City, state, or ZIP code"
              value={filters.city || ''}
              onChange={(e) => handleInputChange('city', e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Property Type
          </label>
          <select
            value={filters.type || ''}
            onChange={(e) => handleInputChange('type', e.target.value || undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any Type</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range
          </label>
          <div className="flex space-x-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice || ''}
              onChange={(e) => handleInputChange('minPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <span className="flex items-center text-gray-500">to</span>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice || ''}
              onChange={(e) => handleInputChange('maxPrice', e.target.value ? Number(e.target.value) : undefined)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms || ''}
            onChange={(e) => handleInputChange('bedrooms', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any</option>
            {BEDROOM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Bathrooms */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bathrooms
          </label>
          <select
            value={filters.bathrooms || ''}
            onChange={(e) => handleInputChange('bathrooms', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Any</option>
            {BATHROOM_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <div className="lg:col-span-2 flex items-end space-x-2">
          <button
            type="submit"
            className="flex-1 bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center"
          >
            <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
            Search Properties
          </button>
          <button
            type="button"
            onClick={clearFilters}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Advanced Search Toggle */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <button
          type="button"
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Advanced Search Options
        </button>
      </div>
    </form>
  );
};

export default SearchForm;