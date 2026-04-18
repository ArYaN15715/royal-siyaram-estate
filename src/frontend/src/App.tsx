import { Layout } from "./components/Layout";
import { ContactSection } from "./pages/sections/ContactSection";
import { CtaSection } from "./pages/sections/CtaSection";
import { DealsSection } from "./pages/sections/DealsSection";
import { HeroSection } from "./pages/sections/HeroSection";
import { LocationsSection } from "./pages/sections/LocationsSection";
import { PropertiesSection } from "./pages/sections/PropertiesSection";
import { ServicesSection } from "./pages/sections/ServicesSection";
import { TestimonialsSection } from "./pages/sections/TestimonialsSection";
import { TrustSection } from "./pages/sections/TrustSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <TrustSection />
      <PropertiesSection />
      <LocationsSection />
      <ServicesSection />
      <DealsSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
    </Layout>
  );
}
