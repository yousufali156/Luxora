// React component-gulo import kora hocche shothik path diye
// 'Subcomponents' folder-ti 'app' folder-er bhetore thakay path adjust kora hoyeche.
import HeroSection from "./Subcomponents/HeroSection/page";
import TopVillas from "./Subcomponents/TopVillas/page";
import Regions from "./Subcomponents/Region/page";
import OurSpecialities from "./Subcomponents/OurSpecialities/page";
import Host from "./Subcomponents/Host/page";
import About from "./Subcomponents/About/page";
import ContactSection from "./Subcomponents/Contact/page";

// Homepage component, jekhane shob section-gulo dekhano hobe
export default function Home() {
  return (
    <main>
      <HeroSection />
      <TopVillas />
      <Regions />
      <OurSpecialities />
      <Host />
      <About />
      <ContactSection />
    </main>
  );
}

