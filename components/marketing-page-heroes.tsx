"use client";

import type { ReactNode } from "react";
import { Badge } from "@/kit/controls/Badge";
import { Divider } from "@/kit/parts/Divider";
import { Row } from "@/kit/parts/Row";
import type { Act } from "@/kit/act";
import { Stage, type LookTokens } from "@/kit/stage";
import { useReducedMotion } from "@/kit/reduced-motion";
import { Bar, Text, Window } from "@/kit/window";
import { ShowcaseReel } from "@/components/showcase-reel";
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

export function WorkPageHero() {
  return (
    <section className="pageHero pageHeroWork" aria-labelledby="work-page-title">
      <div className="container pageHeroGrid">
        <div className="pageHeroCopy">
          <span className="eyebrow">Proven business systems</span>
          <h1 id="work-page-title">
            See exactly how our software works for your business.
          </h1>
          <p>
            No complicated tech jargon — explore eight proven systems across
            retail ERP, offline POS, restaurants, gyms, banking audits, and
            legal firms. Watch any short intro demo directly, backed by hands-on
            training and dedicated ongoing support.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="/contact#contact">
              Book a free walkthrough <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="#work">
              Browse all 8 systems
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="Work highlights">
            <li>8 proven systems</li>
            <li>Short video demos</li>
            <li>Dedicated ongoing support</li>
          </ul>
        </div>
        <ShowcaseReel />
      </div>
    </section>
  );
}

export function DiscussProjectHero() {
  return (
    <section className="pageHero pageHeroDiscuss" aria-labelledby="discuss-page-title">
      <div className="container pageHeroGrid">
        <div className="pageHeroCopy">
          <span className="eyebrow">Easy direct contact</span>
          <h1 id="discuss-page-title">
            Tell us your daily problem. We&apos;ll show you how to fix it.
          </h1>
          <p>
            Share your workflow, branches, and goals — by form, WhatsApp, or
            email. You speak directly with the founder who builds and supports
            your software, with a fast reply and zero sales runaround.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="#contact">
              Send a quick inquiry <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="/work">
              Watch system demos
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="What to expect">
            <li>Fast direct reply</li>
            <li>Free live walkthrough</li>
            <li>Dedicated post-launch support</li>
          </ul>
        </div>
        <HeroScene
          kind="discussion"
          title="Project discussion"
          heading="Simple, zero-jargon first call"
          subheading="Focused on how software saves your team time & money"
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
          <span className="eyebrow">Services &amp; ongoing support</span>
          <h1 id="services-page-title">
            Business software built to fit — supported for the long run.
          </h1>
          <p>
            Build a custom business system from scratch, launch faster by
            tailoring one of our 8 proven industry systems, or bring in
            dedicated ongoing support, training, and upgrades for software you
            already run.
          </p>
          <div className="pageHeroActions">
            <a className="btn btnPrimary" href="/contact#contact">
              Book a free walkthrough <span aria-hidden="true">→</span>
            </a>
            <a className="btn btnOutline" href="#services">
              Compare options
            </a>
          </div>
          <ul className="pageHeroTags" aria-label="Service models">
            <li>Custom business software</li>
            <li>Ready-to-adapt systems</li>
            <li>Dedicated ongoing support</li>
          </ul>
        </div>
        <HeroScene
          kind="services"
          title="Services"
          heading="Three practical ways to work together"
          subheading="Every engagement includes training & priority support"
          rows={servicesRows}
        />
      </div>
    </section>
  );
}
