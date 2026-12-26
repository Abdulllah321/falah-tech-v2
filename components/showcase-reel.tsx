"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useReducedMotion } from "@/kit/reduced-motion";
import { useSiteMotionPaused } from "@/components/use-site-motion-paused";
import {
  INTRO_MODAL_STATE_EVENT,
  openProjectIntro,
} from "@/components/intro-video-lightbox";
import "./showcase-reel.css";

export type ShowcaseSystem = {
  slug: string;
  shortName: string;
  domain: string;
  name: string;
  stackLine: string;
  proofBadge: string;
  accent: string;
  imageSrc: string;
  imageAlt: string;
  introDuration?: string;
};

export const ALL_SHOWCASE_SYSTEMS: ShowcaseSystem[] = [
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
    introDuration: "1:30",
  },
  {
    slug: "server-command-center",
    shortName: "Server Fleet",
    domain: "Infrastructure Ops",
    name: "Server Command Center",
    stackLine: "10-Server Linux Fleet · Tauri v2 + Rust · Live SSH & Backups",
    proofBadge: "10 Nodes · Real-Time Ops",
    accent: "#38bdf8",
    imageSrc: "/projects/server-command-center/intro-poster.png",
    imageAlt: "Server Command Center ten-server telemetry dashboard",
    introDuration: "1:00",
  },
  {
    slug: "shariah-support-services",
    shortName: "Shariah Bank",
    domain: "Banking Operations",
    name: "Shariah Support & Services",
    stackLine: "DAR Field App · Photo Audits · KPI Appraisals · 800+ Branches",
    proofBadge: "800+ Branches · Web + Mobile",
    accent: "#2dd4bf",
    imageSrc: "/projects/shariah-support-services/command-center-analytics.jpg",
    imageAlt: "Shariah Support & Services executive compliance analytics",
    introDuration: "2:15",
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
    introDuration: "2:00",
  },
  {
    slug: "case-management",
    shortName: "Legal Cases",
    domain: "Legal Operations",
    name: "Case Management Portal",
    stackLine: "Court Calendar · Case Diary · 1-Click Cause Lists · 15 WA Templates",
    proofBadge: "Multi-District Litigation",
    accent: "#f59e0b",
    imageSrc: "/projects/case-management/intro-poster.jpg",
    imageAlt: "Legal Case Management court calendar and diary portal",
    introDuration: "1:20",
  },
  {
    slug: "omni-rest",
    shortName: "OmniREST",
    domain: "Developer Tooling",
    name: "OmniREST API Engine",
    stackLine: "1 Prisma Schema → 7 Runtime Adapters · OpenAPI & Field Guards",
    proofBadge: "Zero-Boilerplate APIs",
    accent: "#c084fc",
    imageSrc: "/projects/omni-rest/system-flow.jpeg",
    imageAlt: "OmniREST multi-database API engine architecture",
    introDuration: "1:06",
  },
  {
    slug: "retail-pos",
    shortName: "Retail POS",
    domain: "Offline-First Retail",
    name: "Al Madina Retail POS",
    stackLine: "Tauri v2 + SQLite WAL · 80mm Thermal · Derived Customer Khata",
    proofBadge: "Zero Internet · Instant POS",
    accent: "#34d399",
    imageSrc: "/projects/retail-pos/intro-poster.jpg",
    imageAlt: "Al Madina Retail POS built for retail by Falah Tech",
    introDuration: "1:00",
  },
  {
    slug: "full-retail-erp",
    shortName: "Retail ERP",
    domain: "Enterprise Retail Suite",
    name: "Full Retail ERP",
    stackLine: "208 Models · 5 Portals + Electron Offline POS · FBR IMS · GL & Payroll",
    proofBadge: "208 Models · DB-per-Company",
    accent: "#a78bfa",
    imageSrc: "/projects/full-retail-erp/intro-poster.jpg",
    imageAlt: "Full Retail ERP — From the first scan to the final entry",
    introDuration: "1:50",
  },
];

export function ShowcaseReel({ className }: { className?: string }) {
  const paused = useSiteMotionPaused();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const activeCardRef = useRef<HTMLDivElement>(null);
  const leavingCardRef = useRef<HTMLDivElement>(null);
  const back1Ref = useRef<HTMLDivElement>(null);
  const back2Ref = useRef<HTMLDivElement>(null);
  const hudMetaRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const total = ALL_SHOWCASE_SYSTEMS.length;
  const isPlaying = !paused && !reducedMotion && !hovered && !modalOpen;

  // Pause auto-cycling while the IntroVideoLightbox is open
  useEffect(() => {
    const onModalState = (e: Event) => {
      const open = Boolean((e as CustomEvent<{ open?: boolean }>).detail?.open);
      setModalOpen(open);
    };
    window.addEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
    return () => window.removeEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
  }, []);

  const switchTo = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === activeIndex) return;

      if (reducedMotion || paused) {
        setLeavingIndex(null);
        setActiveIndex(normalized);
        return;
      }

      if (tlRef.current) {
        tlRef.current.kill();
      }
      isAnimatingRef.current = true;
      setLeavingIndex(activeIndex);
      setActiveIndex(normalized);
    },
    [activeIndex, paused, reducedMotion, total],
  );

  // GSAP stacked deck animation: outgoing front card drops DOWN, behind card rises UP into front focus
  useEffect(() => {
    if (leavingIndex === null) return;
    const leavingEl = leavingCardRef.current;
    const activeEl = activeCardRef.current;
    const back1El = back1Ref.current;
    const back2El = back2Ref.current;
    const hudEl = hudMetaRef.current;

    if (!leavingEl || !activeEl) {
      setLeavingIndex(null);
      isAnimatingRef.current = false;
      return;
    }

    const tl = gsap.timeline({
      defaults: { overwrite: "auto" },
      onComplete: () => {
        setLeavingIndex(null);
        isAnimatingRef.current = false;
      },
    });
    tlRef.current = tl;

    // 1. Current front card drops DOWN smoothly and sinks away
    tl.fromTo(
      leavingEl,
      {
        y: 0,
        scale: 1,
        rotateX: 0,
        opacity: 1,
      },
      {
        y: 92,
        scale: 0.9,
        rotateX: -8,
        opacity: 0,
        duration: 0.62,
        ease: "power3.inOut",
      },
      0,
    );

    // 2. Behind card rises UP from the stack into front focus
    tl.fromTo(
      activeEl,
      {
        y: -24,
        scale: 0.945,
        opacity: 0.72,
        filter: "brightness(0.76)",
      },
      {
        y: 0,
        scale: 1,
        opacity: 1,
        filter: "brightness(1)",
        duration: 0.74,
        ease: "power3.out",
      },
      0.06,
    );

    // 3. Peeking depth cards step smoothly forward in the physical stack
    if (back1El) {
      tl.fromTo(
        back1El,
        { y: -26, scale: 0.91, opacity: 0.45 },
        { y: -14, scale: 0.955, opacity: 0.84, duration: 0.66, ease: "power3.out" },
        0.08,
      );
    }
    if (back2El) {
      tl.fromTo(
        back2El,
        { y: -34, scale: 0.87, opacity: 0.15 },
        { y: -26, scale: 0.912, opacity: 0.52, duration: 0.66, ease: "power3.out" },
        0.1,
      );
    }

    // 4. Crisp HUD copy micro-lift
    if (hudEl) {
      tl.fromTo(
        hudEl,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.44, ease: "power2.out" },
        0.2,
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeIndex, leavingIndex]);

  // Auto-cycle every 5.4s when playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      switchTo(activeIndex + 1);
    }, 5400);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPlaying, switchTo]);

  const active = ALL_SHOWCASE_SYSTEMS[activeIndex];
  const next1 = ALL_SHOWCASE_SYSTEMS[(activeIndex + 1) % total];
  const next2 = ALL_SHOWCASE_SYSTEMS[(activeIndex + 2) % total];
  const leaving =
    leavingIndex !== null ? ALL_SHOWCASE_SYSTEMS[leavingIndex] : null;

  return (
    <div
      className={`workReelWrap${className ? ` ${className}` : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ["--reel-accent" as string]: active.accent }}
    >
      {/* Physical 3D stacked deck viewport */}
      <div className="workReelDeckStage">
        {/* Depth card 2 (2 slides behind) */}
        <div
          ref={back2Ref}
          className="workReelStackCard workReelStackCard--back2"
          aria-hidden="true"
        >
          <img src={next2.imageSrc} alt="" />
        </div>

        {/* Depth card 1 (next slide peeking right behind front card) */}
        <div
          ref={back1Ref}
          className="workReelStackCard workReelStackCard--back1"
          aria-hidden="true"
        >
          <img src={next1.imageSrc} alt="" />
        </div>

        {/* Active front card (rises up from behind) */}
        <div
          ref={activeCardRef}
          className="workReelStackCard workReelStackCard--front"
        >
          <div className="workReelViewport">
            <img
              src={active.imageSrc}
              alt={active.imageAlt}
              className="workReelMainImg"
            />
            <div className="workReelScrim" aria-hidden="true" />

            <div className="workReelTopHud">
              <span className="workReelPill">
                <i aria-hidden="true" />
                <b>
                  0{activeIndex + 1} / 0{total}
                </b>
                <span>{active.domain}</span>
              </span>

              <div className="workReelTopRight">
                <span className="workReelProof">{active.proofBadge}</span>
                <div className="workReelArrows">
                  <button
                    type="button"
                    onClick={() => switchTo(activeIndex - 1)}
                    aria-label="Previous production system"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTo(activeIndex + 1)}
                    aria-label="Next production system"
                  >
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Center floating Play Intro trigger when system has a walkthrough film */}
            {active.introDuration && (
              <button
                type="button"
                className="workReelCenterPlay"
                onClick={() => openProjectIntro(active.slug)}
                aria-label={`Play ${active.name} intro video (${active.introDuration})`}
              >
                <span className="workReelCenterPlayIcon" aria-hidden="true">
                  <Play size={19} fill="currentColor" />
                </span>
                <span className="workReelCenterPlayCopy">
                  <strong>Play intro</strong>
                  <small>{active.introDuration} HD film</small>
                </span>
              </button>
            )}

            <div className="workReelBottomHud">
              <div ref={hudMetaRef} className="workReelMeta">
                <h2>{active.name}</h2>
                <p>{active.stackLine}</p>
              </div>
              <div className="workReelHudActions">
                {active.introDuration && (
                  <button
                    type="button"
                    className="workReelPlayBtn"
                    onClick={() => openProjectIntro(active.slug)}
                  >
                    <Play size={13} fill="currentColor" aria-hidden="true" />
                    <span>Intro {active.introDuration}</span>
                  </button>
                )}
                <a className="workReelCta" href={`/work/${active.slug}`}>
                  <span>Explore</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Outgoing front card (drops DOWN smoothly during GSAP switch) */}
        {leaving && (
          <div
            ref={leavingCardRef}
            className="workReelStackCard workReelStackCard--leaving"
            aria-hidden="true"
          >
            <div className="workReelViewport">
              <img
                src={leaving.imageSrc}
                alt=""
                className="workReelMainImg"
              />
              <div className="workReelScrim" />
              <div className="workReelBottomHud">
                <div className="workReelMeta">
                  <h2>{leaving.name}</h2>
                  <p>{leaving.stackLine}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* All 8 Systems Interactive 4×2 Thumbnail Dock */}
      <div
        className="workReelDock"
        role="tablist"
        aria-label="Switch between all 8 production systems"
      >
        {ALL_SHOWCASE_SYSTEMS.map((sys, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={sys.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`workReelThumb${isActive ? " isActive" : ""}`}
              onClick={() => switchTo(idx)}
            >
              <span className="workReelThumbFrame">
                <img src={sys.imageSrc} alt="" aria-hidden="true" />
                {sys.introDuration && (
                  <span className="workReelThumbFilm" aria-hidden="true">
                    <Play size={8} fill="currentColor" />
                  </span>
                )}
                <span
                  key={isActive ? `prog-${activeIndex}` : `idle-${idx}`}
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
  );
}
