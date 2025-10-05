// React theke proyojonio component import kora hocche
import React from "react";

// Villa data-er type define kora hoyeche
type Villa = {
  id: number;
  name: string;
  location: string;
  category: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  squareMeter: string;
  rating: number;
  image: string;
  dailyRent: string;
};

// Sobgulo villa-r data (apnar deya data theke)
const villas: Villa[] = [
    { id: 1, name: "Villa Luna", location: "Greece", category: "Mountains", guests: 11, bedrooms: 6, bathrooms: 10, squareMeter: "400", rating: 4.7, image: "/villa1.jpg", dailyRent: "240" },
    { id: 2, name: "Villa Tosco", location: "Italy", category: "Mountains", guests: 8, bedrooms: 8, bathrooms: 12, squareMeter: "450", rating: 4.4, image: "/villa2.jpg", dailyRent: "300" },
    { id: 3, name: "Aphrodite", location: "Greece", category: "Seaside", guests: 12, bedrooms: 6, bathrooms: 6, squareMeter: "500", rating: 4.9, image: "/villa3.jpg", dailyRent: "200" },
    { id: 4, name: "Villa Makarska", location: "Italy", category: "Mountains", guests: 12, bedrooms: 15, bathrooms: 20, squareMeter: "750", rating: 5.0, image: "/villa4.jpg", dailyRent: "260" },
    { id: 5, name: "Villa Boxane", location: "Greece", category: "Mountains", guests: 4, bedrooms: 5, bathrooms: 6, squareMeter: "275", rating: 4.0, image: "/villa5.jpg", dailyRent: "200" },
    { id: 6, name: "Villa Aphrodite II", location: "Greece", category: "Seaside", guests: 12, bedrooms: 6, bathrooms: 6, squareMeter: "500", rating: 4.9, image: "/villa6.jpg", dailyRent: "320" },
    { id: 7, name: "Villa Sunset", location: "Italy", category: "Mountains", guests: 15, bedrooms: 8, bathrooms: 10, squareMeter: "1000", rating: 4.8, image: "/villa7.jpg", dailyRent: "280" },
    { id: 8, name: "White Lady", location: "Italy", category: "Seaside", guests: 25, bedrooms: 25, bathrooms: 25, squareMeter: "1500", rating: 5.0, image: "/villa8.jpg", dailyRent: "400" },
    { id: 9, name: "Thebes", location: "Greece", category: "Seaside", guests: 5, bedrooms: 6, bathrooms: 6, squareMeter: "240", rating: 3.8, image: "/villa9.jpg", dailyRent: "180" },
];

// Icon-gulor jonno inline SVG component toiri kora hoyeche
const PeopleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-luxora-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.122-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.122-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M12 14a4 4 0 100-8 4 4 0 000 8z" /></svg>;
const BedIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-luxora-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const AreaIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-luxora-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" /></svg>;
const BathIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-luxora-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>;

// Ei component-ti "All Villas" page toiri korbe
const AllVillasPage = () => {
  return (
    // Page-er main container
    <main className="bg-luxora-bg min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 text-center">
        {/* Page-er pradhan heading */}
        <h1 className="text-5xl md:text-7xl font-bold font-playfair text-luxora-primary mb-4">
          All Villas
        </h1>
        {/* Koto gulo property ache ta dekhano hocche */}
        <p className="text-xl text-luxora-gray mb-16">
          Showing {villas.length} Properties
        </p>
        
        {/* Villa card gulo grid layout-e dekhano hocche */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {villas.map((element) => (
            // Proti-ti card-er jonno
            <a href={`/villas/${element.id}`} className="block bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden group" key={element.id}>
              <div className="relative">
                {/* Villa-r image */}
                <img src={element.image} alt={element.name} className="w-full h-72 object-cover"/>
                {/* Daily rent badge */}
                <div className="absolute top-0 left-0 bg-luxora-gold text-luxora-primary px-4 py-2 rounded-br-2xl text-lg font-semibold">
                  From <span className="font-bold">${element.dailyRent}</span>
                </div>
                {/* Rating badge */}
                <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <span>★</span>
                  <span>{element.rating}</span>
                </div>
              </div>

              <div className="p-6 text-left">
                {/* Category */}
                <p className="text-sm font-semibold text-luxora-gold uppercase tracking-wider mb-2">{element.category}</p>
                {/* Villa-r naam */}
                <h4 className="text-2xl font-playfair font-bold text-luxora-primary mb-2 truncate group-hover:text-luxora-highlight transition-colors duration-300">{element.name}</h4>
                {/* Location */}
                <p className="text-md text-luxora-gray mb-4">{element.location}</p>
                
                {/* Specifications */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-luxora-gray text-sm my-4 border-t border-b py-4">
                  <div className="flex items-center"><PeopleIcon /> {element.guests} Guests</div>
                  <div className="flex items-center"><BedIcon /> {element.bedrooms} Bedrooms</div>
                  <div className="flex items-center"><AreaIcon /> {element.squareMeter} m²</div>
                  <div className="flex items-center"><BathIcon /> {element.bathrooms} Bathrooms</div>
                </div>
                
                {/* View Details button */}
                <div className="mt-4 text-center">
                   <span className="inline-block w-full bg-luxora-primary text-white px-6 py-3 rounded-lg text-md font-semibold group-hover:bg-luxora-highlight transition-all duration-300">
                    View Details
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
};

export default AllVillasPage;

