import {
  LandingNavbar,
  HeroSection,
} from "@/components/landing/hero";
import {
  FeaturesSection,
  HowItWorksSection,
  AIFeaturesSection,
  TestimonialsSection,
  FAQSection,
  ContactSection,
  LandingFooter,
} from "@/components/landing/sections";

export default function HomePage() {
  return (
    <>
      <LandingNavbar />
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <AIFeaturesSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <LandingFooter />
    </>
  );
}
