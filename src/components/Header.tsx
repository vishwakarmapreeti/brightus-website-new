import React, { useState } from 'react';
import { useEffect } from 'react';
import { Menu, X, Search, ShoppingCart, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
         <div className="flex-shrink-0">
  <div className="text-2xl font-bold">
    <span
      className={`px-3 py-1 rounded transition-colors duration-300 ${
        isScrolled 
          ? "text-white bg-gradient-to-r from-gray-800 to-gray-600" 
          : "text-gray-800 bg-white/20 backdrop-blur-sm"
      }`}
    >
      BRIGHTUS
    </span>
  </div>
</div>


          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Home</a>
            <a href="#products" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Products</a>
            <a href="#about" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>About</a>
            <a href="#services" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Services</a>
            <a href="#support" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Support</a>
            <a href="#contact" className={`hover:text-[#E6B546] transition-colors ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Contact</a>
          </nav>

          {/* Desktop Right Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Search className={`w-5 h-5 hover:text-[#E6B546] cursor-pointer transition-colors ${
              isScrolled ? 'text-gray-600' : 'text-white'
            }`} />
            <ShoppingCart className={`w-5 h-5 hover:text-[#E6B546] cursor-pointer transition-colors ${
              isScrolled ? 'text-gray-600' : 'text-white'
            }`} />
            <User className={`w-5 h-5 hover:text-[#E6B546] cursor-pointer transition-colors ${
              isScrolled ? 'text-gray-600' : 'text-white'
            }`} />
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`hover:text-[#E6B546] transition-colors ${
                isScrolled ? 'text-gray-600' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-md border-t border-white/20">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">Home</a>
              <a href="#products" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">Products</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">About</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">Services</a>
              <a href="#support" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">Support</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-[#E6B546] transition-colors">Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;