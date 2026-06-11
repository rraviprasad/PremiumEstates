import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home/Home'
import Listings from './pages/Listings/Listings'
import Agents from './pages/Agents/Agents'
import Contact from './pages/Contact/Contact'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        {/* Placeholder Navbar */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="text-2xl font-bold text-primary-600">PremiumEstates</div>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium">Home</Link>
              <Link to="/properties" className="text-gray-700 hover:text-primary-600 font-medium">Properties</Link>
              <Link to="/agents" className="text-gray-700 hover:text-primary-600 font-medium">Agents</Link>
              <Link to="/contact" className="text-gray-700 hover:text-primary-600 font-medium">Contact</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="text-gray-700 font-medium hover:text-primary-600">Log in</button>
              <button className="bg-primary-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">Sign up</button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/properties" element={<Listings />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Placeholder Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400">&copy; 2026 PremiumEstates. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
