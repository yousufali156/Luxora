import React from "react";

// User-er deya notun villa data ekhane add kora hoyeche
export const villas = [
  {
    id: 1,
    name: "Villa Luna",
    location: "Greece",
    category: "Mountains",
    guests: 11,
    bedrooms: 6,
    bathrooms: 10,
    squareMeter: "400",
    rating: 4.7,
    image: "/villa1.jpg",
    dailyRent: "240",
    description: "Nestled high in the mountains of Greece, Villa Luna offers breathtaking panoramic views and ultimate privacy. Perfect for those looking to escape the hustle and bustle.",
    amenities: ["WiFi", "Kitchen", "Heating", "Free Parking", "Jacuzzi", "TV"],
  },
  {
    id: 2,
    name: "Villa Tosco",
    location: "Italy",
    category: "Mountains",
    guests: 8,
    bedrooms: 8,
    bathrooms: 12,
    squareMeter: "450",
    rating: 4.4,
    image: "/villa2.jpg",
    dailyRent: "300",
    description: "Experience the epitome of coastal living in this stunning villa in Italy. With direct access to a private beach, an infinity pool overlooking the ocean, and sun-drenched interiors.",
    amenities: ["WiFi", "Private Pool", "Air Conditioning", "Kitchen", "Beach Access", "Washing Machine"],
  },
  {
    id: 3,
    name: "Aphrodite",
    location: "Greece",
    category: "Seaside",
    guests: 12,
    bedrooms: 6,
    bathrooms: 6,
    squareMeter: "500",
    rating: 4.9,
    image: "/villa3.jpg",
    dailyRent: "200",
    description: "Discover a hidden gem in the heart of the desert. The Golden Dune offers a unique blend of luxury and tradition, featuring a private courtyard and a plunge pool.",
    amenities: ["WiFi", "Private Pool", "Air Conditioning", "Kitchen", "Free Parking", "BBQ Grill"],
  },
  {
    id: 4,
    name: "Villa Makarska",
    location: "Italy",
    category: "Mountains",
    guests: 12,
    bedrooms: 15,
    bathrooms: 20,
    squareMeter: "750",
    rating: 5.0,
    image: "/villa4.jpg",
    dailyRent: "260",
    description: "Set on the tranquil shores of a pristine lake, this luxury pad is an architectural masterpiece. It boasts floor-to-ceiling windows with spectacular water views.",
    amenities: ["WiFi", "Kitchen", "Boat Dock", "Heating", "Fireplace", "Gym"],
  },
  {
    id: 5,
    name: "Villa Boxane",
    location: "Greece",
    category: "Mountains",
    guests: 4,
    bedrooms: 5,
    bathrooms: 6,
    squareMeter: "275",
    rating: 4.0,
    image: "/villa5.jpg",
    dailyRent: "200",
    description: "A cozy and charming villa perfect for a small family getaway. Enjoy the peace and quiet of the countryside with all modern amenities.",
    amenities: ["WiFi", "Kitchen", "Heating", "Free Parking"],
  },
  {
    id: 6,
    name: "Aphrodite",
    location: "Greece",
    category: "Seaside",
    guests: 12,
    bedrooms: 6,
    bathrooms: 6,
    squareMeter: "500",
    rating: 4.9,
    image: "/villa6.jpg",
    dailyRent: "320",
    description: "An exquisite seaside property that offers unparalleled views of the ocean. Ideal for large groups looking for a luxurious escape.",
    amenities: ["WiFi", "Private Pool", "Beach Access", "Air Conditioning"],
  },
  {
    id: 7,
    name: "Villa Sunset",
    location: "Italy",
    category: "Mountains",
    guests: 15,
    bedrooms: 8,
    bathrooms: 10,
    squareMeter: "1000",
    rating: 4.8,
    image: "/villa7.jpg",
    dailyRent: "280",
    description: "As the name suggests, this villa offers the most spectacular sunset views. A grand property designed for comfort and luxury.",
    amenities: ["WiFi", "Kitchen", "Jacuzzi", "Gym", "Fireplace"],
  },
  {
    id: 8,
    name: "White Lady",
    location: "Italy",
    category: "Seaside",
    guests: 25,
    bedrooms: 25,
    bathrooms: 25,
    squareMeter: "1500",
    rating: 5.0,
    image: "/villa8.jpg",
    dailyRent: "400",
    description: "The ultimate luxury destination. The White Lady is a massive estate perfect for events, weddings, or a lavish holiday.",
    amenities: ["WiFi", "Private Pool", "Gym", "Event Space", "Beach Access"],
  },
  {
    id: 9,
    name: "Thebes",
    location: "Greece",
    category: "Seaside",
    guests: 5,
    bedrooms: 6,
    bathrooms: 6,
    squareMeter: "240",
    rating: 3.8,
    image: "/villa9.jpg",
    dailyRent: "180",
    description: "A beautiful and historic villa that combines ancient charm with modern comfort. Located near famous archaeological sites.",
    amenities: ["WiFi", "Kitchen", "Heating", "Historic Property"],
  },
];

// Icon-er jonno component
const AmenityIcon = ({ name }: { name: string }) => {
    const icons: { [key: string]: JSX.Element } = {
        WiFi: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.556A5.5 5.5 0 0112 15c1.472 0 2.822.55 3.889 1.556M12 11c-2.21 0-4 1.79-4 4" /></svg>,
        Kitchen: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6h18M7 6V4a2 2 0 012-2h6a2 2 0 012 2v2m-3 3v6" /></svg>,
        "Private Pool": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h8a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.36 21.053a2 2 0 01-2.225-1.684l-1.09-6.002a2 2 0 011.02-2.217l5.31-2.655a2 2 0 012.23.01l5.308 2.654a2 2 0 011.022 2.217l-1.09 6.002a2 2 0 01-2.225 1.684H7.36z" /></svg>,
        "Air Conditioning": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 12H5M12 19l-7-7 7-7" /></svg>,
        "Free Parking": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m-4-8h8" /></svg>,
        "TV": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>,
        "Jacuzzi": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>,
        "Heating": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a2 2 0 010-2.828l4.243-4.243a2 2 0 012.828 0l4.243 4.243a2 2 0 010 2.828z" /></svg>,
        "Beach Access": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c1.657 0 3-1.343 3-3S13.657 2 12 2 9 3.343 9 5s1.343 3 3 3zm0 2c-2.667 0-8 1.333-8 4v2h16v-2c0-2.667-5.333-4-8-4z" /></svg>,
        "Washing Machine": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H9a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v12a2 2 0 01-2 2z" /></svg>,
        "BBQ Grill": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.225-1.26-.634-1.73M17 20h-2M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.225-1.26.634-1.73M7 20h2" /></svg>,
        "Boat Dock": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
        "Fireplace": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 4h.01M15 11h.01" /></svg>,
        "Gym": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h6.172a2 2 0 001.414-.586l1.414-1.414a2 2 0 012.828 0l1.414 1.414a2 2 0 001.414.586H17z" /></svg>,
        "Event Space": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>,
        "Historic Property": <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>,
    };
    return icons[name] || <div />;
};


const SingleVillaPage = ({ params = { id: '1' } }: { params?: { id: string } }) => {
  const { id } = params;
  const numericId = Number(id);
  const villa = villas.find((v) => v.id === numericId);

  if (!villa) {
    return (
        <div className="h-screen flex flex-col items-center justify-center bg-luxora-bg text-center">
            <h1 className="text-4xl font-playfair text-luxora-primary mb-4">Villa Not Found!</h1>
            <a href="/villas" className="bg-luxora-gold text-luxora-primary px-6 py-3 rounded-md text-lg font-semibold hover:bg-luxora-highlight hover:text-white transition-all duration-300">
                Back to All Villas
            </a>
        </div>
    );
  }

  return (
    <section className="py-24 bg-luxora-bg font-poppins text-luxora-primary">
      <div className="container mx-auto px-6">
        {/* Back button */}
        <div className="mb-8">
            <a href="/villas" className="inline-flex items-center text-luxora-primary hover:text-luxora-gold transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                Back to All Villas
            </a>
        </div>

        {/* Villa Title & Rating */}
        <div className="flex justify-between items-start mb-12">
            <div>
                <h1 className="text-5xl md:text-6xl font-bold font-playfair text-luxora-primary">{villa.name}</h1>
                <p className="text-xl text-luxora-gray mt-2">{villa.location}</p>
            </div>
            <div className="flex items-center bg-white px-4 py-2 rounded-lg shadow-md">
                <span className="text-yellow-500 text-2xl mr-2">★</span>
                <span className="text-2xl font-bold text-luxora-primary">{villa.rating.toFixed(1)}</span>
            </div>
        </div>

        {/* Villa-er image gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-12">
          <div className="w-full h-[550px] rounded-lg overflow-hidden shadow-2xl">
            <img src={villa.image} alt={villa.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="w-full h-full rounded-lg overflow-hidden shadow-lg"><img src="/landing.jpg" alt="Villa View 1" className="w-full h-full object-cover" /></div>
            <div className="w-full h-full rounded-lg overflow-hidden shadow-lg"><img src="/people.jpg" alt="Villa View 2" className="w-full h-full object-cover" /></div>
            <div className="w-full h-full rounded-lg overflow-hidden shadow-lg"><img src="/people2.jpg" alt="Villa View 3" className="w-full h-full object-cover" /></div>
            <div className="w-full h-full rounded-lg overflow-hidden shadow-lg"><img src="/villa10.jpg" alt="Villa View 4" className="w-full h-full object-cover" /></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                {/* Villa Description */}
                <div className="bg-white p-8 rounded-lg shadow-xl mb-8">
                    <h3 className="font-playfair text-3xl font-bold mb-4">About this Villa</h3>
                    <p className="text-luxora-gray text-lg leading-relaxed">{villa.description}</p>
                </div>
                 {/* Villa Amenities */}
                <div className="bg-white p-8 rounded-lg shadow-xl">
                    <h3 className="font-playfair text-3xl font-bold mb-6">What this place offers</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {villa.amenities.map(amenity => (
                            <div key={amenity} className="flex items-center space-x-3 text-lg">
                                <span className="text-luxora-gold"><AmenityIcon name={amenity} /></span>
                                <span>{amenity}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Booking Card */}
            <div className="lg:col-span-1">
                 <div className="bg-white p-8 rounded-lg shadow-xl sticky top-24">
                    <div className="text-2xl font-semibold text-luxora-primary mb-4">
                        <span className="font-bold text-luxora-gold text-4xl">${Number(villa.dailyRent).toLocaleString()}</span> / Day
                    </div>
                    <div className="my-6 border-t border-gray-200"></div>
                     <p className="text-luxora-gray text-lg mb-6">
                        {villa.bedrooms} Bedrooms / {villa.guests} Guests / {villa.bathrooms} Bathrooms
                    </p>
                    <button className="w-full bg-luxora-gold text-luxora-primary px-6 py-4 rounded-lg text-lg font-semibold hover:bg-luxora-highlight hover:text-white transition-all duration-300">
                        Book Now
                    </button>
                 </div>
            </div>
        </div>


        {/* Google map section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold font-playfair text-luxora-primary mb-6">Location</h3>
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233668.38319842555!2d90.27923781347024!3d23.7805732529322!2m3!1f0!2f0!3f0!3m2!1i1024!i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbdd5904c2!2sDhaka!5e0!3m2!1sen!2sbd!4v1672828382755!5m2!1sen!2sbd"
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SingleVillaPage;

