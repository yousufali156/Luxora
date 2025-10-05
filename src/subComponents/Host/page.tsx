// React theke proyojonio component import kora hocche
import React from "react";

// Ei component-ti user-der host howar jonno encourage korbe
const Host = () => {
  return (
    // Section-er main container, jekhane background image, overlay, ebong content alignment kora hoyeche
    <section 
      className="relative py-28 bg-fixed"
      // Background image public folder theke load kora hocche
      style={{ backgroundImage: `url('/host2.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      {/* Background image-er opor ekta kalo overlay deya hoyeche jate text sposto dekhay */}
      <div className="absolute inset-0 bg-black opacity-60"></div>
      
      {/* Section-er content-gulo relative position diye overlay-er opor rakha hoyeche */}
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        
        {/* Choto subheading */}
        <p className="font-semibold text-luxora-gold uppercase tracking-widest mb-2">
          BECOME A HOST
        </p>
        
        {/* Pradhan Heading */}
        <h3 className="text-5xl md:text-6xl font-bold font-playfair mb-4">
          Become a Host
        </h3>
        
        {/* Description text */}
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
          Turn your space into an opportunity. By becoming a host, you can
          connect with reliable tenants, earn extra income, and enjoy the
          peace of mind that comes with our trusted rental platform. We make
          the process simple, secure, and rewarding.
        </p>
        
        {/* Call-to-action button */}
        <a 
          href="/join"
          className="bg-luxora-gold text-luxora-primary px-8 py-3 rounded-lg text-lg font-semibold hover:bg-luxora-highlight hover:text-white transition-all duration-300 transform hover:scale-105 inline-block"
        >
          JOIN TODAY
        </a>
      </div>
    </section>
  );
};

export default Host;
