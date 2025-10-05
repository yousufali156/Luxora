// React theke proyojonio component import kora hocche
import React from "react";

// Proti-ti speciality-r icon-er jonno inline SVG component toiri kora hoyeche
const SeafrontIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>;
const PetFriendlyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3zm0 0c-2.485 0-4.5 2.015-4.5 4.5 0 .828.672 1.5 1.5 1.5h6c.828 0 1.5-.672 1.5-1.5 0-2.485-2.015-4.5-4.5-4.5z" /></svg>;
const ElectricCarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const FitnessIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" /></svg>;
const BoatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1V10m-4 0h12" /></svg>;
const ArrowRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>;

// Specialities data-er type define kora hoyeche
type Speciality = {
  id: number;
  title: string;
  icon: JSX.Element;
  subText: string;
};

// Properties-er specialities gulor data
const specialities: Speciality[] = [
    { id: 1, title: "Seafront", icon: <SeafrontIcon />, subText: "Explore Views" },
    { id: 2, title: "Pet Friendly", icon: <PetFriendlyIcon />, subText: "Bring a Pet" },
    { id: 3, title: "Electric Car", icon: <ElectricCarIcon />, subText: "EV Charging" },
    { id: 4, title: "Fitness/Gym", icon: <FitnessIcon />, subText: "Stay Fit" },
    { id: 5, title: "Boat Morning", icon: <BoatIcon />, subText: "Sail Away" },
];

// Ei component-ti properties-er specialities gulo dekhabe
const OurSpecialities = () => {
  return (
    // Section-er main container, jekhane background color ebong padding deya hoyeche
    <section className="bg-luxora-bg py-24">
      <div className="container mx-auto px-6 text-center">
        {/* Section-er pradhan heading */}
        <h1 className="text-5xl md:text-6xl font-bold font-playfair text-luxora-primary mb-16">
          Our Properties' Specialities
        </h1>
        {/* Specialities-er card gulo grid layout-e dekhano hocche */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {specialities.map((element) => (
            // Proti-ti card-er jonno
            <div 
              key={element.id} 
              className="group bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* Icon */}
              <div className="text-luxora-gold mb-4 group-hover:text-luxora-highlight transition-colors duration-300">
                {element.icon}
              </div>
              {/* Title */}
              <h4 className="text-2xl font-playfair font-bold text-luxora-primary mb-2">
                {element.title}
              </h4>
              {/* Subtext ebong arrow icon */}
              <a href="#" className="inline-flex items-center text-luxora-gray group-hover:text-luxora-gold transition-colors duration-300">
                {element.subText} <ArrowRightIcon />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurSpecialities;
