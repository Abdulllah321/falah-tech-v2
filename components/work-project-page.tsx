import type { WorkProject } from "@/data/work-projects";
import { workProjects } from "@/data/work-projects";
import {
  ContactSection,
  SiteFooter,
  SiteHeader,
  Toast,
  TopBanner,
} from "@/components/site-sections";
import {
  ChatFaq,
  SnakeWorkflowTimeline,
  StickyModuleCards,
} from "@/components/work-animations";
import {
  ProjectIntroVideo,
  ProjectVisualGallery,
} from "@/components/work-media-showcase";
import { workVisuals } from "@/components/work-visuals";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";
import "./work-project-page.css";

export function WorkProjectPage({ project }: { project: WorkProject }) {
  const currentIndex = workProjects.findIndex((p) => p.slug === project.slug);
  const visualEntry = workVisuals[project.slug];
  const nextProjects = [
    workProjects[(currentIndex + 1) % workProjects.length],
    workProjects[(currentIndex + 2) % workProjects.length],
  ];

  const projectUrl = absoluteUrl(`/work/${project.slug}`);
  const primaryImage = absoluteUrl(
    project.introVideo?.posterSrc ??
      project.gallery?.[0]?.src ??
      DEFAULT_OG_IMAGE,
  );

  const structuredDataGraph: Record<string, unknown>[] = [
    buildBreadcrumbJsonLd([
      { name: "Home", pathname: "/" },
      { name: "Selected Work", pathname: "/work" },
      { name: project.title, pathname: `/work/${project.slug}` },
    ]),
    {
      "@type": "SoftwareApplication",
      "@id": `${projectUrl}#software`,
      name: project.title,
      applicationCategory: `${project.kicker} Software`,
      operatingSystem: "Web, Windows, Linux, iOS, Android",
      description: project.heroSummary,
      url: projectUrl,
      image: primaryImage,
      featureList: project.modules.map((m) => `${m.tag}: ${m.title}`),
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  if (project.faqs.length > 0) {
    structuredDataGraph.push({
      "@type": "FAQPage",
      "@id": `${projectUrl}#faq`,
      mainEntity: project.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  if (project.introVideo?.videoSrc) {
    structuredDataGraph.push({
      "@type": "VideoObject",
      "@id": `${projectUrl}#video`,
      name: project.introVideo.title,
      description: project.introVideo.subtitle,
      thumbnailUrl: [absoluteUrl(project.introVideo.posterSrc)],
      contentUrl: absoluteUrl(project.introVideo.videoSrc),
      embedUrl: `${projectUrl}#walkthrough`,
      publisher: { "@id": `${SITE_URL}/#organization` },
      author: { "@type": "Organization", name: SITE_NAME },
    });
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": structuredDataGraph,
  };

  return (
    <>
      <TopBanner />
      <SiteHeader />
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <section className="workDetailHero">
          <div className="container">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href="/#home">Home</a>
                </li>
                <li>
                  <a href="/work">Selected work</a>
                </li>
                <li aria-current="page">{project.title}</li>
              </ol>
            </nav>

            <div className="workDetailHeroGrid">
              <div className="workDetailCopy">
                <span className="eyebrow">
                  {project.kicker} · {project.category}
                </span>
                <h1>{project.title}</h1>
                <p>{project.heroSummary}</p>

                <div className="workDetailActions">
                  <a className="btn btnPrimary" href="/contact#contact">
                    Adapt or build similar{" "}
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                  {project.liveUrl ? (
                    <a
                      className="btn btnOutline"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.liveUrlLabel ?? "Open live project"} ↗
                    </a>
                  ) : (
                    <a className="btn btnOutline" href="#modules">
                      Explore system modules
                    </a>
                  )}
                </div>

                <ul className="workDetailTags" aria-label="System capabilities">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="workDetailVisualCol">
                {visualEntry && (
                  <div
                    className={`workDetailShowcase card inView ${visualEntry.theme}`}
                    aria-label={`${project.title} live interface preview`}
                  >
                    <div className="workDetailShowcaseTop">
                      <span className="workDetailShowcaseTitle">
                        <i aria-hidden="true" />
                        Live system interface
                      </span>
                      <span className="workDetailShowcaseBadge">
                        {project.kicker}
                      </span>
                    </div>
                    <div className="visual workDetailVisual">
                      {visualEntry.node}
                    </div>
                  </div>
                )}

                <div className="workDetailStatsBar" aria-label="System snapshot">
                  {project.stats.map((stat) => (
                    <div className="workDetailStatPill" key={stat.label}>
                      <small>{stat.label}</small>
                      <strong>{stat.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {project.introVideo && (
          <section className="section workVideoSection" id="walkthrough">
            <div className="container">
              <div className="sectionHead">
                <div>
                  <span className="eyebrow">Product introduction</span>
                  <h2>{project.introVideo.title}</h2>
                </div>
                <p>{project.introVideo.subtitle}</p>
              </div>

              <ProjectIntroVideo
                video={project.introVideo}
                projectTitle={project.title}
              />
            </div>
          </section>
        )}

        <section className="section sectionAlt">
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">Operational shift</span>
                <h2>What breaks today vs. what the system fixes.</h2>
              </div>
              <p>
                Every screen and workflow is shaped around the real bottleneck
                the operating team deals with daily.
              </p>
            </div>

            <div className="workContrastGrid">
              <article className="workContrastCard workContrastCard--problem">
                <span className="workContrastLabel">
                  Before · The bottleneck
                </span>
                <h3>{project.problem.heading}</h3>
                <ul>
                  {project.problem.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>

              <article className="workContrastCard workContrastCard--solution">
                <span className="workContrastLabel">
                  After · The production system
                </span>
                <h3>{project.solution.heading}</h3>
                <ul>
                  {project.solution.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section workModulesSection" id="modules">
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">System flow &amp; modules</span>
                <h2>How the workflow moves end to end.</h2>
              </div>
              <p>
                Follow the live operational path across {project.title} — from
                initial entry through reporting.
              </p>
            </div>

            {project.gallery && project.gallery.length > 0 && (
              <ProjectVisualGallery items={project.gallery} />
            )}

            <SnakeWorkflowTimeline modules={project.modules} />

            <StickyModuleCards modules={project.modules} />
          </div>
        </section>

        {project.introVideo && (
          <section className="section workVideoSection" id="walkthrough">
            <div className="container">
              <div className="sectionHead">
                <div>
                  <span className="eyebrow">Product introduction</span>
                  <h2>{project.introVideo.title}</h2>
                </div>
                <p>{project.introVideo.subtitle}</p>
              </div>

              <ProjectIntroVideo
                video={project.introVideo}
                projectTitle={project.title}
              />
            </div>
          </section>
        )}

        <section className="section sectionAlt">
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">Engineering & delivery</span>
                <h2>Built to hold up in daily operations.</h2>
              </div>
              <p>
                Practical architecture choices designed for speed, reliability,
                and clean future expansion.
              </p>
            </div>

            <div className="workHighlightsGrid">
              {project.highlights.map((item, index) => (
                <article className="workHighlightCard" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section workFaqSection">
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">Common questions</span>
                <h2>Direct answers before we scope.</h2>
              </div>
              <p>
                Practical details about adapting, deploying, or extending{" "}
                {project.title} for your team.
              </p>
            </div>

            <ChatFaq faqs={project.faqs} />
          </div>
        </section>

        {project.introVideo && (
          <section className="section workVideoSection" id="walkthrough">
            <div className="container">
              <div className="sectionHead">
                <div>
                  <span className="eyebrow">Product introduction</span>
                  <h2>{project.introVideo.title}</h2>
                </div>
                <p>{project.introVideo.subtitle}</p>
              </div>

              <ProjectIntroVideo
                video={project.introVideo}
                projectTitle={project.title}
              />
            </div>
          </section>
        )}

        <section className="section sectionAlt">
          <div className="container">
            <div className="sectionHead">
              <div>
                <span className="eyebrow">Continue exploring</span>
                <h2>More production systems.</h2>
              </div>
              <p>
                See how Falah Tech approaches other operational environments or
                browse all eight systems.
              </p>
            </div>

            <div className="workNextGrid">
              {nextProjects.map((next) => (
                <a
                  className="workNextCard"
                  href={`/work/${next.slug}`}
                  key={next.slug}
                >
                  <span className="workNextKicker">
                    {next.kicker} · {next.category}
                  </span>
                  <h3>{next.title}</h3>
                  <p>{next.shortDescription}</p>
                  <span className="workNextAction">
                    Explore system <span aria-hidden="true">→</span>
                  </span>
                </a>
              ))}
              <a className="workNextCard workNextCard--all" href="/work">
                <span className="workNextKicker">Full archive</span>
                <h3>All 8 production systems</h3>
                <p>
                  Filter across enterprise platforms, business products, and
                  developer tooling.
                </p>
                <span className="workNextAction">
                  View selected work <span aria-hidden="true">→</span>
                </span>
              </a>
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
