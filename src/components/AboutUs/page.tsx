import React from "react";
// Home page-e bebohar kora About component-ti ekhane import kora hocche
import AboutMini from "../../components/About"; 

// Ei component-ti "About Us" page toiri korbe
const AboutUsPage = () => {
  return (
    // Page-er background color Ivory White (#F8F6F0) kora hoyeche
    <div className="bg-luxora-bg py-12 md:py-20 font-poppins">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Page-er bam dike image thakbe */}
          <div className="w-full h-80 md:h-[500px] rounded-lg overflow-hidden shadow-xl">
            {/* next/image er bodole standard img tag bebohar kora hoyeche ebong brand color add kora hoyeche */}
            <img 
              src="https://placehold.co/800x600/1C1C1C/D4AF37?text=Luxora+Team" 
              alt="Luxora Team"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Page-er dan dike text thakbe */}
          <div className="text-luxora-primary">
            {/* Heading-e Playfair Display font ebong Royal Black color deya hoyeche */}
            <h1 className="text-4xl md:text-5xl font-bold font-playfair text-luxora-primary mb-6">
              Your peace of mind, our priority!
            </h1>
            <p className="mb-4 text-lg text-gray-600">
              At Luxora, we believe that true value comes from creating trust and providing solutions that make life simpler. Our mission is to give you the confidence and security you need, so you can focus on what matters most.
            </p>
            <p className="mb-4 text-lg text-gray-600">
              With years of experience and a passionate team, we are committed to delivering reliable services, innovative approaches, and personalized support tailored to your unique needs.
            </p>
            <p className="text-lg text-gray-600">
              Every step we take is guided by integrity, transparency, and the promise of quality. Your goals become our goals, and your peace of mind remains our top priority.
            </p>
          </div>
        </div>
      </div>
      
      {/* Home page-theke About section-ti ekhane o dekhano hocche */}
      <div className="mt-20">
        <AboutMini />
      </div>
    </div>
  );
};

export default AboutUsPage;

