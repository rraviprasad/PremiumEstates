import React, { useState } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../../components/property/PropertyCard';
import { MOCK_PROPERTIES } from '../../data/properties';

const Listings = () => {
  const [properties] = useState(MOCK_PROPERTIES);

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Properties for You</h1>
            <p className="text-gray-500 mt-1">Showing {properties.length} results</p>
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="flex-1 md:w-64 bg-white border border-gray-200 rounded-xl px-4 py-2 flex items-center">
              <span className="text-sm text-gray-500 mr-2">Sort by:</span>
              <select className="bg-transparent text-sm font-medium text-gray-900 focus:outline-none w-full">
                <option>Newest</option>
                <option>Price (Low to High)</option>
                <option>Price (High to Low)</option>
              </select>
            </div>
            <button className="bg-white border border-gray-200 p-2.5 rounded-xl text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                <Filter size={20} className="text-primary-600" />
                <h2 className="text-lg font-bold text-gray-900">Filters</h2>
              </div>
              
              {/* Status */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Property Status</h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="radio" name="status" className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500" defaultChecked />
                    <span className="ml-2 text-sm text-gray-600">Any</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="status" className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500" />
                    <span className="ml-2 text-sm text-gray-600">For Rent</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="status" className="w-4 h-4 text-primary-600 border-gray-300 focus:ring-primary-500" />
                    <span className="ml-2 text-sm text-gray-600">For Sale</span>
                  </label>
                </div>
              </div>

              {/* Property Type */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Property Type</h3>
                <div className="space-y-2">
                  {['House', 'Apartment', 'Villa', 'Commercial'].map((type) => (
                    <label key={type} className="flex items-center">
                      <input type="checkbox" className="w-4 h-4 rounded text-primary-600 border-gray-300 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-primary-50 text-primary-700 font-semibold py-2.5 rounded-xl hover:bg-primary-100 transition-colors">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Properties Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Listings;
