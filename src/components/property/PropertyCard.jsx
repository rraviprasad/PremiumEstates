import React from 'react';
import { MapPin, BedDouble, Bath, Square, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const PropertyCard = ({ property }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
    >
      <div className="relative h-64 overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-primary-600 shadow-sm">
          {property.status === 'Sale' ? 'For Sale' : 'For Rent'}
        </div>
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 hover:bg-white transition-colors shadow-sm">
          <Heart size={18} />
        </button>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-sm font-medium text-primary-600 mb-1">{property.type}</p>
            <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2 line-clamp-1">{property.title}</h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-gray-900">
              ${property.price.toLocaleString()}
            </span>
            {property.status === 'Rent' && <span className="text-sm text-gray-500">/mo</span>}
          </div>
        </div>
        
        <div className="flex items-center text-gray-500 mb-4 text-sm">
          <MapPin size={16} className="mr-1 text-gray-400" />
          {property.location}
        </div>
        
        <div className="flex items-center justify-between py-4 border-t border-gray-100 text-sm text-gray-600">
          <div className="flex items-center gap-1.5">
            <BedDouble size={18} className="text-gray-400" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath size={18} className="text-gray-400" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square size={18} className="text-gray-400" />
            <span>{property.area} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
