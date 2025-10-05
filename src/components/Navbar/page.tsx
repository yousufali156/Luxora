'use client'; // Ekhon React Hooks (useState) use korar jonno 'use client' likhte hoy

import React, { useState } from "react";
// import Link from "next/link"; // Build error-er karone comment out kora ache

// Hamburger Icon-er jonno SVG component
const HamburgerIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

// Close Icon-er jonno SVG component
const CloseIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);


// Navbar component navigation-er kaj korbe
const Navbar = () => {
  // Mobile view-te menu show/hide korar jonno state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // User login status handle korar jonno state. Default 'false' (logged out)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Logout korar jonno placeholder function
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    // Navbar-er background color Ivory White (#F8F6F0) set kora hoyeche
    <nav className="bg-luxora-bg shadow-md sticky top-0 z-50 font-poppins">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Website-er logo, Playfair Display font ebong Royal Black color deya hoyeche */}
        <a href="/" className="text-3xl font-bold text-luxora-primary font-playfair tracking-wider">
          Luxora
        </a>
        
        {/* Desktop view-er jonno navigation links, Poppins font ebong Royal Black color */}
        <ul className="hidden md:flex items-center space-x-8 text-luxora-primary font-medium">
          {/* Hover korle Gold color hobe */}
          <li><a href="/" className="hover:text-luxora-gold transition-colors">Home</a></li>
          <li><a href="/villas" className="hover:text-luxora-gold transition-colors">Villas</a></li>
          <li><a href="/about" className="hover:text-luxora-gold transition-colors">About Us</a></li>
          <li><a href="/contact" className="hover:text-luxora-gold transition-colors">Contact</a></li>
        </ul>
        
        {/* Desktop view-te Login/Logout button */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            // Logout button-e Royal Black color use kora hoyeche
            <button 
              onClick={handleLogout} 
              className="bg-luxora-primary text-white font-semibold px-4 py-2 rounded-md hover:bg-gray-800 transition-colors"
            >
              Logout
            </button>
          ) : (
            // Login o Sign Up button-e brand color use kora hoyeche
            <>
              <button 
                onClick={() => setIsLoggedIn(true)} 
                className="font-semibold text-luxora-primary hover:text-luxora-gold transition-colors"
              >
                Login
              </button>
              {/* Sign up button-e Gold background ebong Royal Black text color */}
              <button className="bg-luxora-gold text-luxora-primary font-semibold px-4 py-2 rounded-md hover:bg-opacity-90 transition-all duration-300">
                Sign Up
              </button>
            </>
          )}
        </div>
        
        {/* Mobile view-er jonno hamburger icon */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-controls="mobile-menu" aria-expanded={isMenuOpen}>
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </div>
      
      {/* Mobile view-te menu open hole ei section-ti dekhabe */}
      {isMenuOpen && (
        <div className="md:hidden bg-luxora-bg border-t" id="mobile-menu">
          <ul className="flex flex-col items-center space-y-4 py-4 font-medium text-luxora-primary">
            <li><a href="/" onClick={() => setIsMenuOpen(false)} className="hover:text-luxora-gold">Home</a></li>
            <li><a href="/villas" onClick={() => setIsMenuOpen(false)} className="hover:text-luxora-gold">Villas</a></li>
            <li><a href="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-luxora-gold">About Us</a></li>
            <li><a href="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-luxora-gold">Contact</a></li>
             {/* Mobile view-er jonno Login/Logout button */}
            <li className="pt-4 mt-4 border-t w-full text-center">
              {isLoggedIn ? (
                  <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="font-semibold text-red-500">
                    Logout
                  </button>
              ) : (
                <div className="flex flex-col items-center space-y-4 w-full px-6">
                   <button onClick={() => { setIsLoggedIn(true); setIsMenuOpen(false); }} className="font-semibold hover:text-luxora-gold w-full py-2">
                    Login
                  </button>
                  <button onClick={() => setIsMenuOpen(false)} className="bg-luxora-gold text-luxora-primary font-semibold px-6 py-2 rounded-md hover:bg-opacity-90 w-full">
                    Sign Up
                  </button>
                </div>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

