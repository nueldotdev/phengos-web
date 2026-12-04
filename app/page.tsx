import { ContactSection } from "@/src/components/ContactSection";
import { Footer } from "@/src/components/Footer";
import { HeroSection } from "@/src/components/HeroSection";
import { Navbar } from "@/src/components/Navbar";
import { ProcessSection } from "@/src/components/ProcessSection";
import { ServicesSection } from "@/src/components/ServicesSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
