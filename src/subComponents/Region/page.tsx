// React theke proyojonio component import kora hocche
import React from "react";

// Region data-er type define kora hoyeche
type Region = {
  name: string;
  properties: number;
  imageUrl: string;
};

// Vibinno region-er data
const regions: Region[] = [
  {
    name: "Mountains",
    properties: 90,
    imageUrl: "/region1.jpg",
  },
  {
    name: "Coastline",
    properties: 52,
    imageUrl: "/region2.jpg",
  },
];

// Ei component-ti website-er "Our Regions" section toiri korbe
const Regions = () => {
  return (
    // Section-er main container, jekhane background color, padding, ebong font family set kora hoyeche
    <section className="bg-white py-24 font-poppins">
      <div className="container mx-auto px-6 text-center">
        {/* Section-er pradhan heading */}
        <h1 className="text-5xl md:text-6xl font-bold font-playfair text-luxora-primary mb-6">
          Our Regions
        </h1>
        {/* Section-er description */}
        <p className="text-lg text-luxora-gray max-w-3xl mx-auto mb-16">
          Explore the most sought-after destinations where comfort meets
          convenience. Whether you’re drawn to peaceful mountain escapes or
          vibrant coastal living, we’ve got the perfect rental options for you.
        </p>
        
        {/* Region card gulo grid layout-e dekhano hocche */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {regions.map((region) => (
            // Proti-ti card-er jonno
            <div 
              key={region.name} 
              className="group relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Region-er image */}
              <img 
                src={region.imageUrl} 
                alt={region.name} 
                className="w-full h-96 object-cover"
              />
              {/* Image-er opor overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
              {/* Card-er content */}
              <div className="absolute bottom-0 left-0 p-8 text-white text-left">
                <h2 className="text-4xl font-playfair font-bold mb-2">
                  {region.name}
                </h2>
                <p className="text-lg font-semibold text-luxora-gold">
                  <span>{region.properties}</span> Properties
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Regions;
