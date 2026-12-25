"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Badge } from "@/kit/controls/Badge";
import { Divider } from "@/kit/parts/Divider";
import { Row } from "@/kit/parts/Row";
import type { Act } from "@/kit/act";
import { Stage, type LookTokens } from "@/kit/stage";
import { useReducedMotion } from "@/kit/reduced-motion";
import { Bar, Text, Window } from "@/kit/window";
import { useSiteMotionPaused } from "@/components/use-site-motion-paused";
import "./marketing-page-heroes.css";

type LoadingState = { readyRows: number };

type SceneRow = {
  title: string;
  detail: string;
  badge: string;
  titleWidth: number;
  detailWidth: number;
  badgeWidth: number;
  tone: "neutral" | "accent";
};

const initialState: LoadingState = { readyRows: 0 };
const readyState: LoadingState = { readyRows: 5 };
const sceneSize = {
  width: 720,
  height: 440,
  compact: { below: 460, width: 388, height: 384 },
};

const sceneTokens = {
  "--ss-font": "Inter, sans-serif",
  "--ss-canvas": "#ffffff",
  "--ss-surface": "#ffffff",
  "--ss-chrome": "#f7f8f2",
  "--ss-line": "#dce8e3",
  "--ss-line-faint": "rgba(19, 41, 43, 0.08)",
  "--ss-text": "#536766",
  "--ss-text-strong": "#13292b",
  "--ss-text-faint": "#60716f",
  "--ss-accent": "#14b8a6",
  "--ss-accent-soft": "rgba(20, 184, 166, 0.14)",
  "--ss-accent-text": "#087f73",
  "--ss-ink-1": "rgba(20, 184, 166, 0.14)",
  "--ss-radius-window": "15px",
  "--ss-radius-lg": "10px",
} satisfies LookTokens;

const discussionRows: SceneRow[] = [
  {
    title: "Map today's workflow",
    detail: "Where work starts, stalls, and repeats",
    badge: "01",
    titleWidth: 140,
    detailWidth: 210,
    badgeWidth: 28,
    tone: "accent",
  },
  {
    title: "Understand the people",
    detail: "Roles, handoffs, and key users",
    badge: "02",
    titleWidth: 152,
    detailWidth: 180,
    badgeWidth: 28,
    tone: "neutral",
  },
  {
    title: "Define the outcome",
    detail: "What a better system should change",
    badge: "03",
    titleWidth: 136,
    detailWidth: 198,
    badgeWidth: 28,
    tone: "neutral",
  },
  {
    title: "Set the boundaries",
    detail: "Timeline, constraints, and integrations",
    badge: "04",
    titleWidth: 128,
    detailWidth: 214,
    badgeWidth: 28,
    tone: "neutral",
  },
  {
    title: "Agree on a next step",
    detail: "A practical scope to move forward",
    badge: "05",
    titleWidth: 150,
    detailWidth: 190,
    badgeWidth: 28,
    tone: "neutral",
  },
];

const servicesRows: SceneRow[] = [
  {
    title: "Custom business systems",
    detail: "ERP · Workflow automation · Dashboards",
    badge: "01",
    titleWidth: 162,
    detailWidth: 204,
    badgeWidth: 28,
    tone: "accent",
  },
  {
    title: "System adaptation",
    detail: "Proven patterns · Custom modules · Branding",
    badge: "02",
    titleWidth: 124,
    detailWidth: 214,
    badgeWidth: 28,
    tone: "neutral",
  },
  {
    title: "Product engineering",
    detail: "Architecture · Build · Technical ownership",
    badge: "03",
    titleWidth: 136,
    detailWidth: 206,
    badgeWidth: 28,
    tone: "neutral",
  },
  {
    title: "Workflow-first discovery",
    detail: "Users, roles, bottlenecks & integrations",
    badge: "Scope",
    titleWidth: 156,
    detailWidth: 208,
    badgeWidth: 48,
    tone: "neutral",
  },
  {
    title: "Deployment & support",
    detail: "Release, documentation & ongoing care",
    badge: "Live",
    titleWidth: 146,
    detailWidth: 200,
    badgeWidth: 38,
    tone: "neutral",
  },
];

async function resolveRows(a: Act<LoadingState>) {
  await a.wait(850);
  a.mark("resolve");
  for (let readyRows = 1; readyRows <= 5; readyRows += 1) {
    await a.set({ readyRows });
    if (readyRows < 5) await a.wait(80);
  }
}

function LoadingSlot({
  width,
  height = 8,
  radius = 4,
  ready,
  className,
  children,
}: {
  width: number;
  height?: number;
  radius?: number;
  ready: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`marketingSceneSlot${className ? ` ${className}` : ""}`}
      data-ready={ready || undefined}
    >
      <Bar
        className="marketingSceneSkeleton"
        w={width}
        h={height}
        r={radius}
        tone={2}
      />
      <span className="marketingSceneReal">{children}</span>
    </span>
  );
}

function SceneRows({
  rows,
  readyRows,
  layout,
}: {
  rows: SceneRow[];
  readyRows: number;
  layout: "wide" | "compact";
}) {
  return (
    <div className="marketingSceneRows">
      {rows.map((row, index) => {
        const ready = index < readyRows;

        return (
          <div className="marketingSceneRowGroup" key={row.title}>
            <Row
              className="marketingSceneRow"
              pad={layout === "compact" ? 7 : 12}
              title={
                <LoadingSlot
                  width={row.titleWidth}
                  ready={ready}
                  className="marketingSceneTitleSlot"
                >
                  <Text>{row.title}</Text>
                </LoadingSlot>
              }
              subtitle={
                <LoadingSlot
                  width={row.detailWidth}
                  height={7}
                  radius={3.5}
                  ready={ready}
                  className="marketingSceneDetailSlot"
                >
                  <Text className="marketingSceneDetail">{row.detail}</Text>
                </LoadingSlot>
              }
              meta={
                <LoadingSlot
                  width={row.badgeWidth}
                  height={20}
                  radius={10}
                  ready={ready}
                  className="marketingSceneBadgeSlot"
                >
                  <Badge tone={row.tone}>{row.badge}</Badge>
                </LoadingSlot>
              }
            />
            {index < rows.length - 1 && <Divider inset={10} />}
          </div>
        );
      })}
    </div>
  );
}

function HeroScene({
  kind,
  title,
  heading,
  subheading,
  rows,
}: {
  kind: "work" | "discussion" | "services";
  title: string;
  heading: string;
  subheading: string;
  rows: SceneRow[];
}) {
  const paused = useSiteMotionPaused();
  const reducedMotion = useReducedMotion();
  const animate = !paused && !reducedMotion;

  return (
    <div
      className={`pageHeroScene marketingHeroScene marketingHeroScene-${kind}`}
      aria-hidden="true"
      dir="ltr"
    >
      <Stage<LoadingState>
        key={animate ? `${kind}-playing` : `${kind}-still`}
        {...sceneSize}
        initial={initialState}
        poster={readyState}
        script={animate ? resolveRows : undefined}
        play="once"
        accent="#14b8a6"
        tokens={sceneTokens}
        className="marketingHeroStage"
      >
        {(state, _rect, layout) => (
          <Window
            title={title}
            toolbar={
              <Badge tone="neutral">
                {kind === "work"
                  ? "8 projects"
                  : kind === "services"
                    ? "3 models"
                    : "5 steps"}
              </Badge>
            }
            className={`marketingSceneWindow marketingSceneWindow-${kind}`}
            body={{ className: "marketingSceneBody" }}
          >
            <div className="marketingSceneHeader">
              <Text className="marketingSceneHeading">{heading}</Text>
              <Text className="marketingSceneSubheading">{subheading}</Text>
            </div>
            <SceneRows rows={rows} readyRows={state.readyRows} layout={layout} />
          </Window>
        )}
      </Stage>
    </div>
  );
}

type ShowcaseSystem = {
  slug: string;
  shortName: string;
  domain: string;
  name: string;
  stackLine: string;
  proofBadge: string;
  accent: string;
  imageSrc: string;
  imageAlt: string;
};

const flagshipSystems: ShowcaseSystem[] = [
  {
    slug: "membership-management",
    shortName: "MMS Club OS",
    domain: "Gym & Club OS",
    name: "MMS — V-FIT Arena",
    stackLine: "React 19 · NestJS · Prisma 7 · Tauri Offline Edge · QR/RFID",
    proofBadge: "18 Modules · Multi-Tenant",
    accent: "#a3e635",
    imageSrc: "/projects/membership-management/kiosk-and-portal.jpeg",
    imageAlt: "MMS Kiosk Turnstile, Class Schedule, and Member Portal",
  },
  {
    slug: "server-command-center",
    shortName: "Server Fleet",
    domain: "Infrastructure Ops",
    name: "Server Command Center",
    stackLine: "10-Server Linux Fleet · Live SSH Telemetry · Automated Backups",
    proofBadge: "10 Nodes · Real-Time Ops",
    accent: "#38bdf8",
    imageSrc: "/projects/server-command-center/intro-poster.png",
    imageAlt: "Server Command Center ten-server telemetry dashboard",
  },
  {
    slug: "shariah-support-services",
    shortName: "Shariah Bank",
    domain: "Enterprise Banking",
    name: "Shariah Support & Services",
    stackLine: "Branch Inspections · Scholar Interviews · Executive Compliance BI",
    proofBadge: "Banking Scale · Web + Mobile",
    accent: "#2dd4bf",
    imageSrc: "/projects/shariah-support-services/command-center-analytics.jpg",
    imageAlt: "Shariah Support & Services executive compliance analytics",
  },
  {
    slug: "dineora",
    shortName: "Dineora POS",
    domain: "Hospitality Platform",
    name: "Dineora — Restaurant OS",
    stackLine: "POS · Live Kitchen Pass (KDS) · Multi-Branch · Catering & Loyalty",
    proofBadge: "Live POS → KDS Flow",
    accent: "#fb923c",
    imageSrc: "/projects/dineora/intro-poster.jpg",
    imageAlt: "Dineora hospitality POS and kitchen platform",
  },
  {
    slug: "omni-rest",
    shortName: "OmniREST",
    domain: "Developer Tooling",
    name: "OmniREST API Engine",
    stackLine: "Multi-DB Adapters · OpenAPI Generation · RBAC & Query Builder",
    proofBadge: "Zero-Boilerplate APIs",
    accent: "#c084fc",
    imageSrc: "/projects/omni-rest/system-flow.jpeg",
    imageAlt: "OmniREST multi-database API engine architecture",
  },
];

function WorkPortfolioDeck() {
  const paused = useSiteMotionPaused();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const isPlaying = !paused && !reducedMotion && !hovered;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % flagshipSystems.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const active = flagshipSystems[activeIndex];
  const goPrev = () =>
    setActiveIndex(
      (prev) => (prev - 1 + flagshipSystems.length) % flagshipSystems.length,
    );
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % flagshipSystems.length);

  return (
    <div
      className="workReelWrap"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ["--reel-accent" as string]: active.accent }}
    >
      {/* Subtle layered depth plates behind the active stage */}
      <div className="workReelBackPlate workReelBackPlate2" aria-hidden="true" />
      <div className="workReelBackPlate workReelBackPlate1" aria-hidden="true" />

      <div className="workReelStage">
        <div className="workReelViewport">
          {flagshipSystems.map((sys, idx) => (
            <img
              key={sys.slug}
              src={sys.imageSrc}
              alt={sys.imageAlt}
              className={`workReelImg${idx === activeIndex ? " isVisible" : ""}`}
              loading={idx === 0 ? "eager" : "lazy"}
            />
          ))}
          <div className="workReelScrim" aria-hidden="true" />

          <div className="workReelTopHud">
            <span className="workReelPill">
              <i aria-hidden="true" />
              <b>0{activeIndex + 1} / 0{flagshipSystems.length}</b>
              <span>{active.domain}</span>
            </span>

            <div className="workReelTopRight">
              <span className="workReelProof">{active.proofBadge}</span>
              <div className="workReelArrows">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous featured system"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next featured system"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="workReelBottomHud">
            <div className="workReelMeta">
              <h2>{active.name}</h2>
              <p>{active.stackLine}</p>
            </div>
            <a className="workReelCta" href={`/work/${active.slug}`}>
              Explore system <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div
          className="workReelDock"
          role="tablist"
          aria-label="Switch featured production system"
        >
          {flagshipSystems.map((sys, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={sys.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`workReelThumb${isActive ? " isActive" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="workReelThumbFrame">
                  <img src={sys.imageSrc} alt="" aria-hidden="true" />
                  <span
                    className={`workReelProgress${isActive && isPlaying ? " isRunning" : ""}`}
                    aria-hidden="true"
                  />
                </span>
                <span className="workReelThumbLabel">{sys.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function WorkPageHero() {
  return (
    <section className="pageHero pageHeroWork" aria-labelledby="work-page-title">
      <div className="container pageHeroGrid">
        <div className="pageHeroCopy">
          <span className="eyebrow">Selected work</span>
          <h1 id="work-page-title">
            Systems built for the work behind the business.
          </h1>
          <p>
            Explore eight production systems across banking, retail,
            hospitality, membership operations, legal services, and developer
            tooling. Each project focuses on the real workflows software needs
            to support.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="/contact#contact">
              Discuss a project <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="#work">
              Browse selected work
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="Work categories">
            <li>Enterprise systems</li>
            <li>Business products</li>
            <li>Developer tools</li>
          </ul>
        </div>
        <WorkPortfolioDeck />
      </div>
    </section>
  );
}

export function DiscussProjectHero() {
  return (
    <section className="pageHero pageHeroDiscuss" aria-labelledby="discuss-page-title">
      <div className="container pageHeroGrid">
        <div className="pageHeroCopy">
          <span className="eyebrow">Discuss a project</span>
          <h1 id="discuss-page-title">
            Let&apos;s make the workflow easier to run.
          </h1>
          <p>
            Describe the process, the people involved, and the result you need.
            You&apos;ll speak directly with the developer about a practical next
            step, without a sales handoff.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="#contact">
              Start a project brief <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="/work">
              Explore selected work
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="What to expect">
            <li>Direct technical conversation</li>
            <li>Workflow-first discovery</li>
          </ul>
        </div>
        <HeroScene
          kind="discussion"
          title="Project discussion"
          heading="A focused first conversation"
          subheading="Start with the workflow, people, and outcome"
          rows={discussionRows}
        />
      </div>
    </section>
  );
}

export function ServicesPageHero() {
  return (
    <section
      className="pageHero pageHeroServices"
      aria-labelledby="services-page-title"
    >
      <div className="container pageHeroGrid">
        <div className="pageHeroCopy">
          <span className="eyebrow">Services</span>
          <h1 id="services-page-title">
            The right delivery model for serious software.
          </h1>
          <p>
            Commission a tailored operational system, adapt an established
            product concept to your workflows, or bring in direct engineering
            ownership from discovery through deployment.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="/contact#contact">
              Discuss a project <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="#services">
              Compare delivery models
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="Service models">
            <li>Custom business systems</li>
            <li>System adaptation</li>
            <li>Product engineering</li>
          </ul>
        </div>
        <HeroScene
          kind="services"
          title="Services"
          heading="Three ways to work together"
          subheading="Tailored to the stage and complexity of your system"
          rows={servicesRows}
        />
      </div>
    </section>
  );
}
