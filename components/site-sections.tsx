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
          <span className="eyebrow">Founder-led software studio</span>
          <h1>
            Software built around how your business{" "}
            <span>actually works.</span>
          </h1>
          <p>
            Falah Tech designs complete operational systems, from ERP, retail
            POS and banking workflows to restaurant platforms, club operating
            systems, legal case management and infrastructure tools.
          </p>
          <div className="heroActions">
            <a className="btn btnPrimary" href="/work">
              Explore all 8 systems{" "}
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
              Discuss your project
            </a>
          </div>
          <div className="heroProof">
            <div className="proofPips">
              <i>MMS</i>
              <i>SCC</i>
              <i>SSS</i>
            </div>
            <span>
              8 production systems across banking, retail, hospitality, gyms,
              legal services and DevOps.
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
      title: "Custom business systems",
      description:
        "Software designed around your workflows, roles, reporting needs and integrations.",
      features: [
        "ERP and workflow automation",
        "Web and mobile applications",
        "Dashboards and integrations",
      ],
      href: "/services/custom-business-systems",
      link: "Explore custom systems",
    },
    {
      number: "02",
      kind: "adaptation",
      title: "System adaptation",
      description:
        "Start from proven experience in retail, membership, hospitality and legal operations.",
      features: [
        "Faster discovery process",
        "Industry-specific workflows",
        "Custom modules and branding",
      ],
      href: "/services/system-adaptation",
      link: "Explore system adaptation",
    },
    {
      number: "03",
      kind: "engineering",
      title: "Product engineering",
      description:
        "Hands-on technical ownership for founders and teams building difficult products.",
      features: [
        "Architecture and development",
        "Existing product improvement",
        "Deployment and support",
      ],
      href: "/services/product-engineering",
      link: "Explore product engineering",
    },
  ] as const;

  return (
    <section className="section sectionAlt" id="services">
      <div className="container">
        <div className="sectionHead reveal">
          <div>
            <span className="eyebrow">Services</span>
            <h2>The right delivery model for serious software.</h2>
          </div>
          <p>
            Commission a tailored system, adapt an established product concept
            or bring in direct engineering support.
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
  return <>{fragments.contact}</>;
}

export function SiteFooter() {
  return <>{fragments.siteFooter}</>;
}

export function Toast() {
  return <>{fragments.toast}</>;
}
