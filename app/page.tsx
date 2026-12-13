import {
  AboutSection,
  ContactSection,
  HeroSection,
  IndustriesSection,
  ProcessSection,
  ProofStrip,
  ServicesSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
  WorkSection,
} from "@/components/site-sections";

export default function HomePage() {
  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <ProofStrip />
        <ServicesSection />
        <WorkSection />
        <IndustriesSection />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
