import React from 'react';
import { Star, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const AGENTS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Senior Property Consultant',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.9,
    properties: 42,
    phone: '+1 (555) 234-5678'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Commercial Real Estate Expert',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.8,
    properties: 35,
    phone: '+1 (555) 345-6789'
  },
  {
    id: 3,
    name: 'Jessica Williams',
    role: 'Luxury Homes Specialist',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 5.0,
    properties: 28,
    phone: '+1 (555) 456-7890'
  },
  {
    id: 4,
    name: 'David Rodriguez',
    role: 'Investment Advisor',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    rating: 4.7,
    properties: 51,
    phone: '+1 (555) 567-8901'
  }
];

const Agents = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 mb-4"
          >
            Meet Our Expert Agents
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Our team of experienced real estate professionals is dedicated to helping you find the perfect property that matches your lifestyle and goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AGENTS.map((agent, index) => (
            <motion.div 
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={agent.image} 
                  alt={agent.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                <p className="text-primary-600 text-sm font-medium mb-4">{agent.role}</p>
                
                <div className="flex justify-center items-center gap-4 text-sm text-gray-600 mb-6">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-semibold text-gray-900">{agent.rating}</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div>
                    <span className="font-semibold text-gray-900">{agent.properties}</span> Properties
                  </div>
                </div>

                <div className="flex justify-center gap-3">
                  <button className="p-2.5 bg-primary-50 text-primary-600 rounded-full hover:bg-primary-600 hover:text-white transition-colors">
                    <Phone size={18} />
                  </button>
                  <button className="p-2.5 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-900 hover:text-white transition-colors">
                    <Mail size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Agents;
