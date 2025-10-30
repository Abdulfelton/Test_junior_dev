import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-cyan-600">
  MuseCell Therapy
</a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#HOME" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              HOME
            </a>
            <a href="#BENEFITS" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              KEY BENIFITS
            </a>
            <a href="#WORKS" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              HOW IT WORKS
            </a>
            <a href="#REVIEWS" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              REVIEWS
            </a>
            <a href="#FAQs" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              FAQs
            </a>
            <a href="#GALLERY" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              GALLERY
            </a>
            <a href="#QUOTES" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              QUOTES
            </a>
            <a href="#ARTICLES" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              ARTICLES
            </a>
            <button className="text-cyan-600 hover:text-cyan-600 text-cyan-600 px-6 py-2 rounded-lg font-semibold transition-colors">
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
  <a href="#HOME" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    HOME
  </a>
  <a href="#BENEFITS" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    KEY BENIFITS
  </a>
  <a href="#WORKS" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    HOW IT WORKS
  </a>
  <a href="#REVIEWS" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    REVIEWS
  </a>
  <a href="#FAQs" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    FAQs
  </a>
  <a href="#GALLERY" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    GALLERY
  </a>
  <a href="#QUOTES" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    QUOTES
  </a>
  <a href="#ARTICLES" className="block text-gray-700 hover:text-blue-600 font-medium py-2">
    ARTICLES
  </a>
  <button className="w-full text-cyan-600 hover:text-cyan-600 px-6 py-2 rounded-lg font-semibold transition-colors">
    Book Appointment
  </button>
</div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;