import React from 'react';
import { Search, MapPin, Home as HomeIcon, Building, Key } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gray-900/60 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80" 
          alt="Luxury Home" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Find Your Dream Home
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto"
          >
            Discover premium properties, apartments, and houses for rent and sale in the most exclusive neighborhoods.
          </motion.p>
          
          {/* Search Bar Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4 max-w-4xl mx-auto"
          >
            <div className="flex-1 flex items-center border border-gray-200 rounded-xl px-4 py-3">
              <Search className="text-gray-400 w-5 h-5 mr-3" />
              <input type="text" placeholder="Search by location, property type..." className="w-full focus:outline-none text-gray-700" />
            </div>
            <Link to="/properties" className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors whitespace-nowrap flex items-center">
              Search Properties
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore by Property Type</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Browse our wide range of properties categorized to help you find exactly what you're looking for.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: HomeIcon, title: 'Houses', count: '1,200+' },
              { icon: Building, title: 'Apartments', count: '3,500+' },
              { icon: MapPin, title: 'Villas', count: '450+' },
              { icon: Key, title: 'Commercial', count: '800+' }
            ].map((category, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-center cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <category.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{category.title}</h3>
                <p className="text-gray-500 text-sm">{category.count} properties</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
