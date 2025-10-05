// React theke proyojonio component import kora hocche
import React from "react";

// Ei component-ti website-er Hero Section toiri korbe
const HeroSection = () => {
  return (
    // Section-er main container, jekhane background image, overlay, ebong content alignment kora hoyeche
    <section 
      className="relative h-screen flex items-center justify-center text-center text-white"
      // Background image public folder theke load kora hocche
      style={{ backgroundImage: `url('/landing.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Background image-er opor ekta kalo overlay deya hoyeche jate text sposto dekhay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Hero section-er content-gulo relative position diye overlay-er opor rakha hoyeche */}
      <div className="relative z-10 p-6">
        {/* Pradhan Heading */}
        <h1 className="text-5xl md:text-7xl font-bold font-playfair mb-4 animate-fade-in-down">
          BE OUR GUEST
        </h1>
        {/* Subheading ba tagline */}
        <p className="text-lg md:text-xl font-poppins text-luxora-gray mb-8 animate-fade-in-up">
          LIVE LIKE A KING IN OUR BEST HOUSES
        </p>
        {/* Call-to-action button */}
        <a 
          href="/villas"
          className="bg-luxora-gold text-luxora-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-luxora-highlight hover:text-white transition-all duration-300 transform hover:scale-105"
        >
          Explore Villas
        </a>
      </div>
    </section>
  );
};

export default HeroSection;

