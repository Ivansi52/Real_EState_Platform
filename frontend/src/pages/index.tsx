'use client';

import React from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout/Layout';
import PropertyCard from '@/components/Property/PropertyCard';
import SearchForm from '@/components/Search/SearchForm';
import { useQuery } from '@apollo/client';
import { GET_PROPERTIES } from '@/utils/graphql/queries';
import { PropertyType } from '@/types';
import {
  HomeIcon,
  BuildingOfficeIcon,
  BuildingStorefrontIcon,
  GlobeAltIcon,
  StarIcon,
  UserGroupIcon,
  CheckBadgeIcon,
} from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const { data: featuredData, loading: featuredLoading } = useQuery(GET_PROPERTIES, {
    variables: {
      filters: { status: 'ACTIVE' },
      pagination: { page: 1, limit: 6 },
    },
  });

  const featuredProperties = featuredData?.properties?.edges || [];

  const features = [
    {
      icon: HomeIcon,
      title: 'Find Your Dream Home',
      description: 'Browse thousands of properties and find the perfect place to call home.',
    },
    {
      icon: UserGroupIcon,
      title: 'Trusted Agents',
      description: 'Work with experienced real estate professionals who understand your needs.',
    },
    {
      icon: CheckBadgeIcon,
      title: 'Verified Listings',
      description: 'All our properties are verified and updated regularly for accuracy.',
    },
    {
      icon: StarIcon,
      title: '5-Star Service',
      description: 'Experience exceptional service from our dedicated team of professionals.',
    },
  ];

  const propertyTypes = [
    {
      type: PropertyType.APARTMENT,
      title: 'Apartments',
      description: 'Modern living spaces in prime locations',
      icon: BuildingOfficeIcon,
      count: 1250,
    },
    {
      type: PropertyType.HOUSE,
      title: 'Houses',
      description: 'Spacious family homes with yards',
      icon: HomeIcon,
      count: 890,
    },
    {
      type: PropertyType.COMMERCIAL,
      title: 'Commercial',
      description: 'Office spaces and retail properties',
      icon: BuildingStorefrontIcon,
      count: 320,
    },
    {
      type: PropertyType.LAND,
      title: 'Land',
      description: 'Investment opportunities and development plots',
      icon: GlobeAltIcon,
      count: 150,
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Home
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Discover thousands of properties across the country. 
              From cozy apartments to luxury homes, we have something for everyone.
            </p>
            <div className="max-w-4xl mx-auto">
              <SearchForm />
            </div>
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Explore Property Types
            </h2>
            <p className="text-lg text-gray-600">
              Find the perfect property type that matches your lifestyle and needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {propertyTypes.map((item) => (
              <Link
                key={item.type}
                href={`/properties?type=${item.type}`}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4 group-hover:bg-primary-200 transition-colors">
                  <item.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-3">{item.description}</p>
                <p className="text-sm text-primary-600 font-medium">
                  {item.count.toLocaleString()} properties
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Properties
            </h2>
            <p className="text-lg text-gray-600">
              Handpicked properties that offer exceptional value and location
            </p>
          </div>

          {featuredLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-lg h-80"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              href="/properties"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose RealEstate?
            </h2>
            <p className="text-lg text-gray-600">
              We make finding and selling property simple, transparent, and stress-free
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Find Your Next Home?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of satisfied customers who found their perfect property with us
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/properties"
              className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 transition-colors"
            >
              Browse Properties
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-700 hover:bg-primary-800 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;