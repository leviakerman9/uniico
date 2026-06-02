import Hero from "@/components/sections/Hero";
import PartnersSlider from "@/components/sections/PartnersSlider";
import ProductsSection from "@/components/sections/ProductsSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ProcessSection from "@/components/sections/ProcessSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CTASection from "@/components/sections/CTASection";

export const metadata = {
  title: "Uniico Glass India Pvt Ltd | Industrial Glass Manufacturing — Gwalior",
  description:
    "Premier glass manufacturer in Gwalior, MP. Toughened glass, laminated glass, structural glazing, insulated glass units. ISO 9001:2015 certified. BIS marked.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductsSection />
      <PartnersSlider />
      <WhyChooseUs />
      <ProcessSection />
      <CertificationsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
