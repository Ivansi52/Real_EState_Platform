'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Property, PropertyType } from '@/types';
import {
  MapPinIcon,
  HomeIcon,
  HeartIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { IMAGE_PLACEHOLDER } from '@/utils/constants';

interface PropertyCardProps {
  property: Property;
  showFavorite?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (propertyId: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  showFavorite = true,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const formatPrice = (price: number) => {
    // Форматируем цену с правильным отображением валюты
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`;
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getPropertyTypeLabel = (type: PropertyType) => {
    switch (type) {
      case PropertyType.APARTMENT:
        return 'Apartment';
      case PropertyType.HOUSE:
        return 'House';
      case PropertyType.COMMERCIAL:
        return 'Commercial';
      case PropertyType.LAND:
        return 'Land';
      default:
        return type;
    }
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(property.id);
    }
  };

  return (
    <Link href={`/properties/${property.id}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group cursor-pointer">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={property.images[0] || IMAGE_PLACEHOLDER}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-200"
          />
          
          {/* Property Type Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-2 py-1 rounded-full text-xs font-medium">
              {getPropertyTypeLabel(property.type)}
            </span>
          </div>

          {/* Favorite Button */}
          {showFavorite && (
            <button
              onClick={handleFavoriteClick}
              className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
            >
              {isFavorite ? (
                <HeartSolidIcon className="w-5 h-5 text-red-500" />
              ) : (
                <HeartIcon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          )}

          {/* Price Badge */}
          <div className="absolute bottom-3 left-3">
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-lg font-bold text-gray-900">
                {formatPrice(property.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Title and Location */}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {property.title}
          </h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <MapPinIcon className="w-4 h-4 mr-1 flex-shrink-0" />
            <span className="text-sm truncate">
              {property.city}, {property.state}
            </span>
          </div>

          {/* Property Details */}
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center space-x-4">
              {property.bedrooms && (
                <div className="flex items-center">
                  <HomeIcon className="w-4 h-4 mr-1" />
                  <span>{property.bedrooms} bed</span>
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center">
                  <span className="mr-1">🛁</span>
                  <span>{property.bathrooms} bath</span>
                </div>
              )}
              {property.area && (
                <div className="flex items-center">
                  <span className="mr-1">📐</span>
                  <span>{property.area.toLocaleString()} sqft</span>
                </div>
              )}
            </div>
          </div>

          {/* Agent and Stats */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center mr-2">
                <span className="text-xs font-medium text-gray-600">
                  {property.agent.firstName[0]}
                </span>
              </div>
              <span className="text-sm text-gray-600">
                {property.agent.firstName} {property.agent.lastName}
              </span>
            </div>

            {property.stats && (
              <div className="flex items-center text-sm text-gray-500">
                <StarIcon className="w-4 h-4 mr-1" />
                <span>{property.stats.reviewsCount} reviews</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;