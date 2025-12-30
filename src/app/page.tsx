import HeroSlider from "@/components/HeroSlider/HeroSlider";
import Services from "@/components/Services/Services";
import AboutSection from "@/components/About/AboutSection";
import LocationSection from "@/components/Location/LocationSection";

export default function Home() {
  return (
    <main>
      <HeroSlider />
      <div id="services">
        <Services />
      </div>
      <AboutSection />
      <LocationSection />
    </main>
  );
}
