import React from "react";

// Villa data-te public folder theke image path bebohar kora hoyeche
const villas = [
  {
    id: 1,
    name: "Serene Mountain Retreat",
    location: "Mountain View, USA",
    category: "Mountain",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    squareMeter: 250,
    dailyRent: 35000,
    image: "/villa1.jpg", // placeholder-er bodole public folder-er image
  },
  {
    id: 2,
    name: "Coastal Sunshine Villa",
    location: "Coastline, Italy",
    category: "Coastal",
    guests: 8,
    bedrooms: 4,
    bathrooms: 4,
    squareMeter: 320,
    dailyRent: 55000,
    image: "/villa2.jpg", // placeholder-er bodole public folder-er image
  },
  {
    id: 3,
    name: "The Golden Dune",
    location: "Desert Oasis, UAE",
    category: "Desert",
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    squareMeter: 200,
    dailyRent: 42000,
    image: "/villa3.jpg", // placeholder-er bodole public folder-er image
  },
   {
    id: 4,
    name: "Lakeside Luxury Pad",
    location: "Lakefront, Switzerland",
    category: "Lakeside",
    guests: 10,
    bedrooms: 5,
    bathrooms: 5,
    squareMeter: 400,
    dailyRent: 75000,
    image: "/villa4.jpg", // placeholder-er bodole public folder-er image
  },
];

// Icon-gulor jonno inline SVG bebohar kora hocche
const DotIcon = () => <svg viewBox="0 0 1024 1024" fill="currentColor" height="1em" width="1em" className="mx-1 text-luxora-gold"><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64z"></path></svg>;
const PeopleIcon = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>;
const BedIcon = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em"><path d="M19 7H5c-1.1 0-2 .9-2 2v6h2v-2h14v2h2V9c0-1.1-.9-2-2-2zm-8 4H9V9h2v2z"></path></svg>;
const AreaIcon = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em"><path d="M21 3H3v18h18V3zm-2 16H5V5h14v14zM7 15h2v-2H7v2zm4 0h2v-2h-2v2zm4 0h2v-2h-2v2zM7 11h2V9H7v2zm4 0h2V9h-2v2zm4 0h2V9h-2v2z"></path></svg>;
const BathIcon = () => <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em"><path d="M6 15c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm12-4h-2v3h2c1.1 0 2-.9 2-2s-.9-1-2-1zM4 5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2H4zm0 2h11v10H4V7z"></path></svg>;


// Ei component-ti shobgulo villa-er ekta list dekhabe
const VillasPage = () => {
  return (
    <div className="py-20 bg-luxora-bg font-poppins">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold font-playfair text-luxora-primary">Our Exclusive Villas</h1>
          <p className="text-luxora-gray text-lg mt-4">{villas.length} Properties Found</p>
        </div>
        
        {/* Ekhane grid layout use kore shobgulo villa dekhano hocche */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {villas.map((element) => (
            // Prottek-ta card-e click korle oi villa-er details page-e jabe
            <a href={`/villas/${element.id}`} key={element.id} className="group bg-white rounded-lg shadow-lg overflow-hidden block transform hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="relative">
                <img src={element.image} alt={element.name} className="w-full h-64 object-cover"/>
                <div className="absolute top-4 right-4 bg-luxora-gold text-luxora-primary text-sm font-semibold px-3 py-1 rounded-full">
                  {element.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-md text-luxora-gray">
                  <span>{element.location}</span>
                </div>
                <h3 className="font-playfair font-bold text-2xl mt-2 mb-4 text-luxora-primary group-hover:text-luxora-gold transition-colors duration-300">{element.name}</h3>
                
                {/* Villa-er specification */}
                <div className="grid grid-cols-2 gap-4 text-md text-luxora-primary mb-4">
                  <div className="flex items-center gap-2"><PeopleIcon /><span>{element.guests} Guests</span></div>
                  <div className="flex items-center gap-2"><BedIcon /><span>{element.bedrooms} Bedrooms</span></div>
                  <div className="flex items-center gap-2"><AreaIcon /><span>{element.squareMeter} m²</span></div>
                  <div className="flex items-center gap-2"><BathIcon /><span>{element.bathrooms} Bathrooms</span></div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200 text-right">
                  <div className="text-xl font-semibold text-luxora-primary">
                    From <span className="font-bold text-luxora-gold">৳{element.dailyRent.toLocaleString()} / Day</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VillasPage;

