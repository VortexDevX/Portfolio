import SiteHeader from "./SiteHeader";
import HeroSection from "./HeroSection";
import FeaturedWork from "./FeaturedWork";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import SiteFooter from "./SiteFooter";

export default function HomeSlice() {
  return (
    <div className="min-h-[100dvh] w-full bg-canvas text-ink">
      <SiteHeader isHome />
      <main>
        <HeroSection />
        <FeaturedWork />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
