import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="tw-bg-gray-50 tw-shadow-sm tw-sticky tw-top-0 tw-z-50">
      <div className="container tw-mx-auto tw-px-4">
        <div className="tw-flex tw-justify-between tw-items-center tw-h-16">
          
          {/* Logo */}
          <Link 
            to="/" 
            className="tw-font-bold tw-text-2xl" 
            style={{ fontFamily: 'Montserrat, sans-serif' }}
            onClick={() => setIsMenuOpen(false)} // Close menu on logo click
          >
            Ahamed Sagor
          </Link>

          {/* Desktop Nav Links */}
          <div className="tw-hidden md:tw-flex tw-space-x-6">
            <Link to="/" className="tw-font-medium tw-text-gray-700 hover:tw-text-blue-600">Home</Link>
            <Link to="/about" className="tw-font-medium tw-text-gray-700 hover:tw-text-blue-600">About</Link>
            <Link to="/projects" className="tw-font-medium tw-text-gray-700 hover:tw-text-blue-600">Projects</Link>
            <Link to="/contact" className="tw-font-medium tw-text-gray-700 hover:tw-text-blue-600">Contact</Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:tw-hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} // Toggle menu
              className="tw-p-2 tw-rounded-md focus:tw-outline-none focus:tw-ring-2 focus:tw-ring-gray-400"
            >
              {/* Simple Hamburger Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" className="tw-h-6 tw-w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {/* This appears when isMenuOpen is true */}
      <div className={`md:tw-hidden ${isMenuOpen ? 'tw-block' : 'tw-hidden'}`}>
        <div className="tw-px-2 tw-pt-2 tw-pb-3 tw-space-y-1 sm:tw-px-3 tw-border-t">
          <Link 
            to="/" 
            className="tw-block tw-px-3 tw-py-2 tw-rounded-md tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200"
            onClick={() => setIsMenuOpen(false)} // Close menu on click
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className="tw-block tw-px-3 tw-py-2 tw-rounded-md tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            to="/projects" 
            className="tw-block tw-px-3 tw-py-2 tw-rounded-md tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Projects
          </Link>
          <Link 
            to="/contact" 
            className="tw-block tw-px-3 tw-py-2 tw-rounded-md tw-font-medium tw-text-gray-700 hover:tw-bg-gray-200"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;