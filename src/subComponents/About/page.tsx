// React theke proyojonio component import kora hocche
import React from "react";

// Standard `img` tag bebohar kora hocche compilation error eranor jonno

// Ei component-ti "About Us" section toiri korbe, ja homepage-e dekhano jabe
const About = () => {
  return (
    // Section-er main container, jekhane background color, padding, ebong font family set kora hoyeche
    <section className="bg-luxora-bg py-24 font-poppins">
      <div className="container mx-auto px-6">
        {/* Grid layout use kore content-ke dui bhage bhag kora hoyeche: text ebong image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Bam pasher text content */}
          <div className="text-left">
            {/* Section-er title */}
            <h1 className="text-5xl md:text-6xl font-bold font-playfair text-luxora-primary mb-6">
              About Luxora
            </h1>
            {/* About us-er description, prottek-ti paragraph-e spacing deya hoyeche */}
            <div className="space-y-4 text-lg text-luxora-gray leading-relaxed">
              <p>
                At <strong>Luxora</strong>, our mission is simple — to make finding 
                and renting a home stress-free, transparent, and enjoyable. We believe 
                that your living space should give you comfort and peace of mind. 
              </p>
              <p>
                With a growing network of trusted property owners and tenants, we connect 
                people with the right homes in the right locations. From modern city 
                apartments to peaceful retreats, we’re here to provide options that fit 
                your lifestyle. 
              </p>
              <p>
                Our team is dedicated to ensuring every rental experience is safe, fair, 
                and straightforward. We’re not just about properties — we’re about people, trust, and 
                building lasting connections.
              </p>
            </div>
            {/* Slogan ba tag line-er jonno ekta block */}
            <div className="mt-8 border-l-4 border-luxora-gold pl-4">
                <p className="text-xl italic text-luxora-primary font-semibold">
                    We strive to offer you the best possible homes to stay!
                </p>
            </div>
          </div>
          
          {/* Dan pasher image-gulo */}
          <div className="relative h-[500px]">
            {/* Prothom image, ektu pichone ebong boro size-e dekhano hocche */}
            <div className="absolute top-0 left-0 w-3/4 h-3/4 rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <img 
                src="/people.jpg" 
                alt="Happy people in a luxury setting" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Dwitio image, samne ebong dan dike ektu niche dekhano hocche */}
            <div className="absolute bottom-0 right-0 w-2/3 h-2/3 rounded-lg overflow-hidden shadow-2xl border-8 border-luxora-bg transform hover:scale-105 transition-transform duration-300">
              <img 
                src="/people2.jpg" 
                alt="A classy living room" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

