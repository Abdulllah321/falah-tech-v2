import {
  AboutSection,
  ContactSection,
  HeroSection,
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
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
