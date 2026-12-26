"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useReducedMotion } from "@/kit/reduced-motion";
import { useSiteMotionPaused } from "@/components/use-site-motion-paused";
import {
  INTRO_MODAL_STATE_EVENT,
  openProjectIntro,
} from "@/components/intro-video-lightbox";
import "./showcase-reel.css";

export type ShowcaseView = {
  label: string;
  src: string;
  alt: string;
};

export type ShowcaseSystem = {
  slug: string;
  shortName: string;
  domain: string;
  name: string;
  stackLine: string;
  proofBadge: string;
  accent: string;
  introDuration: string;
  views: ShowcaseView[];
};

export const ALL_SHOWCASE_SYSTEMS: ShowcaseSystem[] = [
  {
    slug: "full-retail-erp",
    shortName: "Retail ERP",
    domain: "Enterprise Retail Suite",
    name: "Full Retail ERP",
    stackLine: "208 Models · 5 Portals + Electron Offline POS · FBR IMS · GL & Payroll",
    proofBadge: "208 Models · DB-per-Tenant",
    accent: "#a78bfa",
    introDuration: "1:50",
    views: [
      {
        label: "Overview",
        src: "/projects/full-retail-erp/intro-poster.jpg",
        alt: "Full Retail ERP — From the first scan to the final entry",
      },
      {
        label: "Checkout POS",
        src: "/projects/full-retail-erp/retail-checkout.jpg",
        alt: "Full Retail ERP multi-outlet offline POS checkout",
      },
      {
        label: "Supply Chain",
        src: "/projects/full-retail-erp/procurement-and-stock.jpg",
        alt: "Full Retail ERP supplier quotations, landed cost and stock transfers",
      },
      {
        label: "Finance & HR",
        src: "/projects/full-retail-erp/finance-and-payroll.jpg",
        alt: "Full Retail ERP attendance, bank advice and general ledger",
      },
    ],
  },
  {
    slug: "membership-management",
    shortName: "MMS Club OS",
    domain: "Gym & Club OS",
    name: "MMS — V-FIT Arena",
    stackLine: "React 19 · NestJS · Prisma 7 · Tauri Offline Edge · QR/RFID",
    proofBadge: "18 Modules · Multi-Tenant",
    accent: "#a3e635",
    introDuration: "1:30",
    views: [
      {
        label: "Kiosk & Portal",
        src: "/projects/membership-management/kiosk-and-portal.jpeg",
        alt: "MMS Kiosk Turnstile, Class Schedule, and Member Portal",
      },
      {
        label: "POS & Retention",
        src: "/projects/membership-management/finance-and-pos.jpeg",
        alt: "MMS pro-shop 80mm POS, tax invoicing, and WhatsApp retention",
      },
      {
        label: "Architecture",
        src: "/projects/membership-management/system-flow.jpeg",
        alt: "MMS Bun Turborepo web, NestJS API, and Tauri edge architecture",
      },
      {
        label: "Poster",
        src: "/projects/membership-management/intro-poster.jpeg",
        alt: "MMS Membership Management System product intro poster",
      },
    ],
  },
  {
    slug: "server-command-center",
    shortName: "Server Fleet",
    domain: "Infrastructure Ops",
    name: "Server Command Center",
    stackLine: "10-Server Linux Fleet · Tauri v2 + Rust · Live SSH & Backups",
    proofBadge: "10 Nodes · Real-Time Ops",
    accent: "#38bdf8",
    introDuration: "1:00",
    views: [
      {
        label: "Fleet Cockpit",
        src: "/projects/server-command-center/intro-poster.png",
        alt: "Server Command Center ten-server telemetry dashboard",
      },
      {
        label: "Terminal & SFTP",
        src: "/projects/server-command-center/terminal-and-sftp.jpeg",
        alt: "Server Command Center PTY terminal and native SFTP",
      },
      {
        label: "Security & DB",
        src: "/projects/server-command-center/security-and-backups.jpeg",
        alt: "Server Command Center encrypted vault, firewall and DB snapshots",
      },
      {
        label: "Architecture",
        src: "/projects/server-command-center/system-flow.jpeg",
        alt: "Server Command Center Rust backend and SQLite architecture",
      },
    ],
  },
  {
    slug: "shariah-support-services",
    shortName: "Shariah Bank",
    domain: "Banking Operations",
    name: "Shariah Support & Services",
    stackLine: "DAR Field App · Photo Audits · KPI Appraisals · 800+ Branches",
    proofBadge: "800+ Branches · Web + Mobile",
    accent: "#2dd4bf",
    introDuration: "2:15",
    views: [
      {
        label: "Command BI",
        src: "/projects/shariah-support-services/command-center-analytics.jpg",
        alt: "Shariah Support & Services executive compliance analytics",
      },
      {
        label: "Field Mobile",
        src: "/projects/shariah-support-services/field-audit-mobile.jpg",
        alt: "Scholar mobile field audit, dress-code evidence and DAR app",
      },
      {
        label: "System Flow",
        src: "/projects/shariah-support-services/system-flow.jpg",
        alt: "Two synchronized environments for Shariah banking compliance",
      },
      {
        label: "Poster",
        src: "/projects/shariah-support-services/intro-poster.jpg",
        alt: "Shariah Support & Services walkthrough poster",
      },
    ],
  },
  {
    slug: "dineora",
    shortName: "Dineora POS",
    domain: "Hospitality Platform",
    name: "Dineora — Restaurant OS",
    stackLine: "POS · Live Kitchen Pass (KDS) · Multi-Branch · Catering & Loyalty",
    proofBadge: "Live POS → KDS Flow",
    accent: "#fb923c",
    introDuration: "2:00",
    views: [
      {
        label: "Platform Film",
        src: "/projects/dineora/intro-poster.jpg",
        alt: "Dineora hospitality POS and kitchen display platform",
      },
    ],
  },
  {
    slug: "case-management",
    shortName: "Legal Cases",
    domain: "Legal Operations",
    name: "Case Management Portal",
    stackLine: "Court Calendar · Case Diary · 1-Click Cause Lists · 15 WA Templates",
    proofBadge: "Multi-District Litigation",
    accent: "#f59e0b",
    introDuration: "1:20",
    views: [
      {
        label: "Court Calendar",
        src: "/projects/case-management/court-calendar.jpg",
        alt: "Legal Case Management district-filtered court calendar",
      },
      {
        label: "Case Diary",
        src: "/projects/case-management/case-diary.jpg",
        alt: "Case file with parties, advocates, orders and petitions",
      },
      {
        label: "Cause List & WA",
        src: "/projects/case-management/cause-list-and-whatsapp.jpg",
        alt: "One-click printable cause list and 15 WhatsApp client templates",
      },
      {
        label: "Poster",
        src: "/projects/case-management/intro-poster.jpg",
        alt: "Case Management System product film poster",
      },
    ],
  },
  {
    slug: "omni-rest",
    shortName: "OmniREST",
    domain: "Developer Tooling",
    name: "OmniREST API Engine",
    stackLine: "1 Prisma Schema → 7 Runtime Adapters · OpenAPI & Field Guards",
    proofBadge: "Zero-Boilerplate APIs",
    accent: "#c084fc",
    introDuration: "1:06",
    views: [
      {
        label: "Architecture",
        src: "/projects/omni-rest/system-flow.jpeg",
        alt: "OmniREST Prisma schema to 7 runtime adapters flow",
      },
      {
        label: "Query Engine",
        src: "/projects/omni-rest/adapters-and-queries.jpeg",
        alt: "OmniREST dot-notation relation filters and cursor pagination",
      },
      {
        label: "Security & Docs",
        src: "/projects/omni-rest/security-and-openapi.jpeg",
        alt: "OmniREST field guards, complexity scoring and Swagger UI",
      },
      {
        label: "Poster",
        src: "/projects/omni-rest/intro-poster.jpeg",
        alt: "OmniREST v0.5 product film poster",
      },
    ],
  },
  {
    slug: "retail-pos",
    shortName: "Retail POS",
    domain: "Offline-First Retail",
    name: "Al Madina Retail POS",
    stackLine: "Tauri v2 + SQLite WAL · 80mm Thermal · Derived Customer Khata",
    proofBadge: "Zero Internet · Instant POS",
    accent: "#34d399",
    introDuration: "1:00",
    views: [
      {
        label: "Live Counter UI",
        src: "/projects/retail-pos/live-billing-ui.png",
        alt: "Al Madina POS live bilingual hardware counter screen",
      },
      {
        label: "Billing & Khata",
        src: "/projects/retail-pos/billing-and-khata.jpg",
        alt: "Keyboard-first billing, thermal receipt and derived Udhaar ledger",
      },
      {
        label: "Hisaab & Stock",
        src: "/projects/retail-pos/hisaab-and-inventory.jpg",
        alt: "Size/brand variant inventory, supplier payables and PIN-locked profit",
      },
      {
        label: "Poster",
        src: "/projects/retail-pos/intro-poster.jpg",
        alt: "Al Madina POS built for retail by Falah Tech",
      },
    ],
  },
];

const TOTAL = ALL_SHOWCASE_SYSTEMS.length;

function getRelativeOffset(index: number, active: number) {
  return (index - active + TOTAL) % TOTAL;
}

function getSlotStyle(offset: number) {
  if (offset === 0) {
    return {
      y: 0,
      scale: 1,
      rotateX: 0,
      opacity: 1,
      zIndex: 30,
      filter: "brightness(1)",
    };
  }
  if (offset === 1) {
    return {
      y: -15,
      scale: 0.955,
      rotateX: 0,
      opacity: 0.88,
      zIndex: 20,
      filter: "brightness(0.74)",
    };
  }
  if (offset === 2) {
    return {
      y: -28,
      scale: 0.91,
      rotateX: 0,
      opacity: 0.56,
      zIndex: 10,
      filter: "brightness(0.52)",
    };
  }
  return {
    y: -36,
    scale: 0.87,
    rotateX: 0,
    opacity: 0,
    zIndex: 1,
    filter: "brightness(0.45)",
  };
}

export function ShowcaseReel({ className }: { className?: string }) {
  const paused = useSiteMotionPaused();
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewIndices, setViewIndices] = useState<number[]>(() =>
    ALL_SHOWCASE_SYSTEMS.map(() => 0),
  );
  const [hovered, setHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef<number>(0);
  const mountedRef = useRef(false);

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

  const switchTo = useCallback((nextIdx: number) => {
    const normalized = ((nextIdx % TOTAL) + TOTAL) % TOTAL;
    setActiveIndex((current) => (current === normalized ? current : normalized));
  }, []);

  const setActiveView = useCallback((sysIdx: number, viewIdx: number) => {
    setViewIndices((prev) => {
      if (prev[sysIdx] === viewIdx) return prev;
      const next = [...prev];
      next[sysIdx] = viewIdx;
      return next;
    });
  }, []);

  // Pure persistent-DOM GSAP stack choreography: zero unmount flash, locked 60fps GPU transforms.
  useLayoutEffect(() => {
    const prevIdx = prevIndexRef.current;
    const cards = cardRefs.current;

    if (!mountedRef.current || reducedMotion || paused) {
      mountedRef.current = true;
      prevIndexRef.current = activeIndex;
      cards.forEach((el, i) => {
        if (!el) return;
        const slot = getSlotStyle(getRelativeOffset(i, activeIndex));
        gsap.killTweensOf(el);
        gsap.set(el, { ...slot, force3D: true });
      });
      return;
    }

    if (prevIdx === activeIndex) return;
    prevIndexRef.current = activeIndex;

    const tl = gsap.timeline({ defaults: { overwrite: "auto" } });

    cards.forEach((el, i) => {
      if (!el) return;
      const nextOffset = getRelativeOffset(i, activeIndex);
      const target = getSlotStyle(nextOffset);

      if (i === prevIdx) {
        // Outgoing front card: gracefully drops DOWN and sinks out of view, then quietly tucks to back of deck
        gsap.set(el, { zIndex: 40 });
        tl.to(
          el,
          {
            y: 68,
            scale: 0.92,
            rotateX: -6,
            opacity: 0,
            filter: "brightness(0.7)",
            duration: 0.56,
            ease: "power3.inOut",
            force3D: true,
            onComplete: () => {
              gsap.set(el, {
                ...target,
                force3D: true,
              });
            },
          },
          0,
        );
      } else if (i === activeIndex) {
        // Incoming card from behind: rises smoothly UP from peeking deck slot into front focus
        const currentY = Number(gsap.getProperty(el, "y")) || -18;
        const startY = currentY > -8 ? -20 : currentY;
        gsap.set(el, { zIndex: 30 });
        tl.fromTo(
          el,
          {
            y: startY,
            scale: 0.945,
            rotateX: 2,
            opacity: 0.78,
            filter: "brightness(0.76)",
          },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            filter: "brightness(1)",
            duration: 0.72,
            ease: "expo.out",
            force3D: true,
          },
          0.04,
        );
      } else {
        // All remaining deck cards glide smoothly to their new depth slot
        gsap.set(el, { zIndex: target.zIndex });
        tl.to(
          el,
          {
            y: target.y,
            scale: target.scale,
            rotateX: 0,
            opacity: target.opacity,
            filter: target.filter,
            duration: 0.66,
            ease: "expo.out",
            force3D: true,
          },
          0.04,
        );
      }
    });

    return () => {
      tl.kill();
    };
  }, [activeIndex, paused, reducedMotion]);

  // Smooth auto-cycle every 5.6s when idle
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOTAL);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const active = ALL_SHOWCASE_SYSTEMS[activeIndex];

  return (
    <div
      className={`srDeckRoot${className ? ` ${className}` : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ ["--reel-accent" as string]: active.accent }}
    >
      {/* Persistent 3D GSAP Card Stack — all 8 cards live in DOM for silky 60fps transitions */}
      <div className="srStackViewport">
        {ALL_SHOWCASE_SYSTEMS.map((sys, idx) => {
          const isFront = idx === activeIndex;
          const activeViewIdx = viewIndices[idx] ?? 0;
          const currentView = sys.views[activeViewIdx] ?? sys.views[0];

          return (
            <div
              key={sys.slug}
              ref={(node) => {
                cardRefs.current[idx] = node;
              }}
              className={`srCard${isFront ? " isFront" : ""}`}
              aria-hidden={!isFront}
              style={{ ["--card-accent" as string]: sys.accent }}
            >
              {/* Clean top studio bar ABOVE screenshot (zero overlap on product UI) */}
              <div className="srCardBar">
                <div className="srCardBarLeft">
                  <span className="srDot" aria-hidden="true" />
                  <span className="srIndex">
                    0{idx + 1} / 0{TOTAL}
                  </span>
                  <span className="srDomain">{sys.domain}</span>
                </div>
                <div className="srCardBarRight">
                  <span className="srProof">{sys.proofBadge}</span>
                  <div className="srNavArrows">
                    <button
                      type="button"
                      tabIndex={isFront ? 0 : -1}
                      onClick={() => switchTo(activeIndex - 1)}
                      aria-label="Previous system"
                    >
                      <ArrowLeft size={13} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      tabIndex={isFront ? 0 : -1}
                      onClick={() => switchTo(activeIndex + 1)}
                      aria-label="Next system"
                    >
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Unobstructed 16:9 Product Visual Viewport (shows ALL screens per system) */}
              <div className="srMediaFrame">
                <img
                  key={currentView.src}
                  src={currentView.src}
                  alt={currentView.alt}
                  className="srMediaImg"
                  loading={idx < 3 ? "eager" : "lazy"}
                />
                {sys.views.length > 1 && (
                  <div
                    className="srViewChips"
                    role="group"
                    aria-label={`${sys.name} screens`}
                  >
                    {sys.views.map((view, vIdx) => (
                      <button
                        key={view.label}
                        type="button"
                        tabIndex={isFront ? 0 : -1}
                        className={`srViewChip${vIdx === activeViewIdx ? " isActive" : ""}`}
                        onClick={() => setActiveView(idx, vIdx)}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Clean bottom control bar BELOW screenshot (zero text covering screenshot) */}
              <div className="srCardFoot">
                <div className="srMeta">
                  <h2>{sys.name}</h2>
                  <p>{sys.stackLine}</p>
                </div>
                <div className="srActions">
                  <button
                    type="button"
                    tabIndex={isFront ? 0 : -1}
                    className="srPlayBtn"
                    onClick={() => openProjectIntro(sys.slug)}
                  >
                    <Play size={12} fill="currentColor" aria-hidden="true" />
                    <span>Play intro</span>
                    <em>{sys.introDuration}</em>
                  </button>
                  <a
                    className="srExploreBtn"
                    tabIndex={isFront ? 0 : -1}
                    href={`/work/${sys.slug}`}
                  >
                    <span>Explore</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sleek, compact 8-System Selector Strip below the floating 3D stack */}
      <div
        className="srSelectorGrid"
        role="tablist"
        aria-label="Select from all 8 production systems"
      >
        {ALL_SHOWCASE_SYSTEMS.map((sys, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={sys.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`srPillTab${isActive ? " isActive" : ""}`}
              onClick={() => switchTo(idx)}
              style={{ ["--tab-accent" as string]: sys.accent }}
            >
              <span className="srPillNum">0{idx + 1}</span>
              <span className="srPillName">{sys.shortName}</span>
              <span
                key={isActive ? `bar-${activeIndex}` : `idle-${idx}`}
                className={`srPillProg${isActive && isPlaying ? " isRunning" : ""}`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
