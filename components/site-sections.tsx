import { ContactFormSection } from "@/components/contact-section";
import { ServiceVisual } from "@/components/service-visuals";
import { ShowcaseReel } from "@/components/showcase-reel";
import { fragments } from "./fragments";

export function TopBanner() {
  return <>{fragments.topBanner}</>;
}

export function SiteHeader() {
  return <>{fragments.siteHeader}</>;
}

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="heroGrid heroGridShowcase container">
        <div className="heroCopy">
          <span className="eyebrow">Custom business software &amp; support</span>
          <h1>
            Software built around how your business{" "}
            <span>actually works.</span>
          </h1>
          <p>
            No complicated tech jargon — just reliable ERP, offline POS,
            restaurant, gym, banking, and legal systems designed to save your
            staff hours, stop revenue leakage, and stay backed by dedicated
            ongoing support after launch.
          </p>
          <div className="heroActions">
            <a className="btn btnPrimary" href="/work">
              Watch all 8 system demos{" "}
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn btnOutline" href="/contact#contact">
              Book a free walkthrough
            </a>
          </div>
          <div className="heroProof">
            <div className="proofPips">
              <i>ERP</i>
              <i>POS</i>
              <i>24/7</i>
            </div>
            <span>
              Hands-on staff training, smooth setup &amp; dedicated post-launch
              support included.
            </span>
          </div>
        </div>
        <div className="heroReelCol">
          <ShowcaseReel />
        </div>
      </div>
    </section>
  );
}

export function ProofStrip() {
  return <>{fragments.proofStrip}</>;
}

export function ServicesSection() {
  const services = [
    {
      number: "01",
      kind: "workflow",
      title: "Custom business software",
      description:
        "Replace messy spreadsheets and manual follow-ups with software tailored around your exact branches, billing, and profit reports.",
      features: [
        "Built around your team's daily workflow",
        "Works cleanly on desktop, counter & mobile",
        "Clear owner profit & branch visibility",
      ],
      href: "/services/custom-business-systems",
      link: "Explore custom software",
    },
    {
      number: "02",
      kind: "adaptation",
      title: "Ready-to-adapt systems",
      description:
        "Launch faster by starting from our proven systems for retail ERP, offline POS, gyms, restaurants, banking audits, and law firms.",
      features: [
        "Go live in weeks instead of months",
        "Tailored receipts, tax rules & WhatsApp alerts",
        "Your brand with zero forced monthly rent",
      ],
      href: "/services/system-adaptation",
      link: "Explore ready systems",
    },
    {
      number: "03",
      kind: "engineering",
      title: "Dedicated support & care",
      description:
        "Support is everything in software. We train your staff, answer fast during busy hours, and keep upgrading your system as you grow.",
      features: [
        "Direct priority help — no slow ticket queues",
        "Hands-on onboarding & safe data migration",
        "Ongoing updates as you add branches & staff",
      ],
      href: "/services/product-engineering",
      link: "Explore dedicated support",
    },
  ] as const;

  return (
    <section className="section sectionAlt" id="services">
      <div className="container">
        <div className="sectionHead reveal">
          <div>
            <span className="eyebrow">How we help your business</span>
            <h2>Practical software that fits your floor — backed by real support.</h2>
          </div>
          <p>
            Start from scratch, adapt a proven industry system, or count on a
            dependable support partner that never disappears after launch.
          </p>
        </div>
        <div className="serviceGrid">
          {services.map((service) => (
            <article
              className="service reveal"
              data-spotlight
              key={service.number}
            >
              <span className="serviceNumber">{service.number}</span>
              <ServiceVisual kind={service.kind} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="serviceMore" href={service.href}>
                {service.link} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkSection() {
  return <>{fragments.work}</>;
}

export function AboutSection() {
  return <>{fragments.about}</>;
}

export function ProcessSection() {
  return <>{fragments.process}</>;
}

export function ContactSection() {
  return <ContactFormSection />;
}

export function SiteFooter() {
  return <>{fragments.siteFooter}</>;
}

export function Toast() {
  return <>{fragments.toast}</>;
}
