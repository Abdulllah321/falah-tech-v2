import { industryPages } from "@/data/landing-pages";
import { ServiceVisual } from "@/components/service-visuals";
import { fragments } from "./fragments";

export function TopBanner() {
  return <>{fragments.topBanner}</>;
}

export function SiteHeader() {
  return <>{fragments.siteHeader}</>;
}

export function HeroSection() {
  return <>{fragments.hero}</>;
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

export function IndustriesSection() {
  return (
    <section className="section industrySection sectionAlt" id="industries">
      <div className="container">
        <div className="sectionHead">
          <div>
            <span className="eyebrow">Industry experience</span>
            <h2>Software for complex operating environments.</h2>
          </div>
          <p>
            Explore Falah Tech’s work across banking, retail, hospitality, legal,
            and membership operations.
          </p>
        </div>
        <div className="industryGrid">
          {industryPages.map((industry, index) => (
            <a
              className="industryCard"
              href={`/industries/${industry.slug}`}
              key={industry.slug}
            >
              <span className="industryNumber">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{industry.title}</h3>
              <p>{industry.description}</p>
              <span className="industryCardLink">
                Explore industry <span aria-hidden="true">→</span>
              </span>
            </a>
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
