import HeroSection from "../components/sections/HeroSection.jsx";
import FeaturedSection from "../components/sections/FeaturedSection.jsx";
import StorySection from "../components/sections/StorySection.jsx";
import ContactLocationSection from "../components/sections/ContactLocationSection.jsx";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <StorySection />
      <ContactLocationSection />
    </>
  );
}
