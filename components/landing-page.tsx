import type { LandingPageEntry } from "@/data/landing-pages";
import {
  ContactSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import { ServiceVisual } from "@/components/service-visuals";
import { BankingOperationsVisual } from "@/components/banking-operations-visual";
import { RelatedSystemPreview } from "@/components/related-system-preview";
import { DeliveryLoadingPreview } from "@/components/delivery-loading-preview";

const siteUrl = "https://www.falah-tech.com";

export function LandingPage({ page }: { page: LandingPageEntry }) {
  const isService = page.kind === "service";
  const isBanking = page.kind === "industry" && page.slug === "banking";
  const isSystemAdaptation =
    page.kind === "service" && page.slug === "system-adaptation";
  const path = `/${page.kind === "service" ? "services" : "industries"}/${page.slug}`;
  const categoryHref = page.kind === "service" ? "/#services" : "/#industries";
  const structuredData = {
    "@context": "https://schema.org",
    "@type": page.kind === "service" ? "Service" : "WebPage",
    name: page.title,
    url: `${siteUrl}${path}`,
    description: page.description,
    ...(page.kind === "service"
      ? {
          serviceType: page.title,
          provider: {
            "@type": "Organization",
            name: "Falah Tech",
            url: siteUrl,
          },
        }
      : { about: page.title }),
  };
  const relatedIntro = (
    <>
      <div>
        <span className="eyebrow">Explore more</span>
        <h2>Related services and industries.</h2>
      </div>
      <p>Explore other areas of Falah Tech’s work and delivery.</p>
    </>
  );
  const relatedCards = page.related.map((related, index) => {
    const category = related.href.startsWith("/industries/")
      ? "Industry"
      : related.href.startsWith("/services/")
        ? "Service"
        : "More to explore";
    const position = ["featured", "second", "third"][index] ?? "support";
    const cardContent = (
      <>
        <span className="relatedPageMeta">
          <span className="relatedPageIndex">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="relatedPageCategory">{category}</span>
        </span>
        <span className="relatedPageTitle">{related.title}</span>
        <p>{related.description}</p>
        <span className="relatedPageAction">
          {isService && !isSystemAdaptation ? (
            <span className="relatedPageActionLabel">
              Explore {related.title}
            </span>
          ) : (
            "Explore area"
          )}
          <span className="relatedPageArrow" aria-hidden="true">
            →
          </span>
        </span>
      </>
    );

    return (
      <a
        className={`relatedPageCard${isService && !isSystemAdaptation ? ` relatedPageCardService relatedPageCardService--${position}` : ""}${isSystemAdaptation ? ` relatedPageCardBento relatedPageCardBento--${position}` : ""}`}
        href={related.href}
        key={related.href}
      >
        {isSystemAdaptation && index === 0 && (
          <div className="relatedPageBentoVisual">
            <RelatedSystemPreview />
          </div>
        )}
        {isSystemAdaptation ? (
          <div className="relatedPageCardCopy">{cardContent}</div>
        ) : (
          cardContent
        )}
      </a>
    );
  });

  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <section
          className={`detailHero${isService ? " detailHeroService" : ""}${isBanking ? " detailHeroBanking" : ""}`}
        >
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/#home">Home</a>
                </li>
                <li>
                  <a href={categoryHref}>
                    {page.kind === "service" ? "Services" : "Industries"}
                  </a>
                </li>
                <li aria-current="page">{page.title}</li>
              </ol>
            </nav>
            <div
              className={`detailHeroGrid${isService ? " detailHeroGridService" : ""}${isBanking ? " detailHeroGridBanking" : ""}`}
            >
              <div className="detailHeroCopy">
                <span className="eyebrow">{page.eyebrow}</span>
                <h1>{page.title}</h1>
                <p>{page.intro}</p>
                <div className="detailActions">
                  <a className="btn btnPrimary" href="/contact#contact">
                    Discuss a project
                  </a>
                  <a className="btn btnOutline" href={categoryHref}>
                    Explore {page.kind === "service" ? "services" : "industries"}
                  </a>
                </div>
              </div>
              {page.kind === "service" ? (
                <div className="detailHeroVisual">
                  <ServiceVisual
                    kind={page.visualKind}
                    presentation="detail"
                  />
                </div>
              ) : isBanking ? (
                <div className="detailHeroVisual detailHeroBankingVisual">
                  <BankingOperationsVisual />
                </div>
              ) : (
                <aside
                  className="detailHighlights"
                  aria-label="Page highlights"
                >
                  <span className="detailHighlightsLabel">Areas of focus</span>
                  <ul>
                    {page.capabilities.map((capability) => (
                      <li key={capability.title}>{capability.title}</li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>
          </div>
        </section>

        <section
          className={`section detailOverview sectionAlt${isService ? " detailOverviewService" : ""}${isBanking ? " detailOverviewBanking" : ""}`}
        >
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">
                  {page.kind === "service" ? "What we do" : "Operational needs"}
                </span>
                <h2>{page.overviewHeading}</h2>
              </div>
              <p>{page.overview}</p>
            </div>
            <div className="detailCapabilityGrid">
              {page.capabilities.map((capability, index) => (
                <article
                  className={`detailCapability${isService ? " detailCapabilityService" : ""}${isBanking ? " detailCapabilityBanking" : ""}`}
                  key={capability.title}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className={`section detailDelivery${isService && !isSystemAdaptation ? " detailDeliveryService" : ""}`}
        >
          <div
            className={`container detailDeliveryPanel${isService ? " detailDeliveryPanelService" : ""}${isSystemAdaptation ? " detailDeliveryPanelSystemAdaptation" : ""}`}
          >
            <div className="detailDeliveryCopy">
              <span className="eyebrow">Delivery approach</span>
              <h2>{page.deliveryHeading}</h2>
              <p>{page.delivery}</p>
            </div>
            {isSystemAdaptation && (
              <div className="detailDeliveryPreview">
                <DeliveryLoadingPreview />
              </div>
            )}
            <ol className="detailDeliverySteps">
              <li>
                <span aria-hidden="true">01</span>
                <span className="detailDeliveryStepLabel">
                  Discover workflows and requirements
                </span>
              </li>
              <li>
                <span aria-hidden="true">02</span>
                <span className="detailDeliveryStepLabel">
                  Design the architecture and delivery phases
                </span>
              </li>
              <li>
                <span aria-hidden="true">03</span>
                <span className="detailDeliveryStepLabel">
                  Build, test, deploy, and support
                </span>
              </li>
            </ol>
          </div>
        </section>

        <section
          className={`section relatedPages${isBanking ? " relatedPagesBanking" : ""}${isSystemAdaptation ? " relatedPagesSystemAdaptation" : ""}${isService && !isSystemAdaptation ? " relatedPagesService" : ""}`}
        >
          <div className="container">
            {!isSystemAdaptation && (
              <div className="sectionHead">{relatedIntro}</div>
            )}
            <div
              className={`relatedPageGrid${isSystemAdaptation ? " relatedPageBentoGrid" : ""}`}
            >
              {isSystemAdaptation && (
                <div className="sectionHead relatedPageBentoIntro">
                  {relatedIntro}
                </div>
              )}
              {relatedCards}
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
      <SiteFooter />
      <Toast />
    </>
  );
}
