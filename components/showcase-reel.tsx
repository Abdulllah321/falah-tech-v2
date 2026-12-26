"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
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
    stackLine: "Offline Counter Billing · Multi-Branch Stock · Auto Profit & Loss · Payroll & Tax",
    proofBadge: "All-in-One ERP · Dedicated Support",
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
    domain: "Gyms & Wellness Clubs",
    name: "Membership Management (MMS)",
    stackLine: "Turnstile Gate Access · Pro-Shop Billing · Auto WhatsApp Renewals · Member Portal",
    proofBadge: "Stop Leakage · Multi-Branch",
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
        alt: "MMS pro-shop billing, tax invoicing, and WhatsApp retention",
      },
      {
        label: "How It Works",
        src: "/projects/membership-management/system-flow.jpeg",
        alt: "How MMS connects front desk, turnstile gates, POS, and member portal",
      },
      {
        label: "Intro Film",
        src: "/projects/membership-management/intro-poster.jpeg",
        alt: "MMS Membership Management System product intro poster",
      },
    ],
  },
  {
    slug: "server-command-center",
    shortName: "Server Control",
    domain: "Business Uptime & Ops",
    name: "Server Command Center",
    stackLine: "Monitor Every Server in One View · 1-Click Restarts, Safe Backups & Downtime Alerts",
    proofBadge: "Prevent Downtime · 24/7 Control",
    accent: "#38bdf8",
    introDuration: "1:00",
    views: [
      {
        label: "Live Cockpit",
        src: "/projects/server-command-center/intro-poster.png",
        alt: "Server Command Center multi-server live health dashboard",
      },
      {
        label: "Files & Control",
        src: "/projects/server-command-center/terminal-and-sftp.jpeg",
        alt: "Server Command Center remote control and file manager",
      },
      {
        label: "Security & Backups",
        src: "/projects/server-command-center/security-and-backups.jpeg",
        alt: "Server Command Center encrypted vault, firewall and automatic backups",
      },
      {
        label: "Overview",
        src: "/projects/server-command-center/system-flow.jpeg",
        alt: "Server Command Center desktop and mobile operations overview",
      },
    ],
  },
  {
    slug: "shariah-support-services",
    shortName: "Banking Audits",
    domain: "Banking Compliance",
    name: "Shariah Support & Services",
    stackLine: "Photo-Verified Branch Audits · Daily Staff Activity Logs · Instant Executive KPI Reports",
    proofBadge: "800+ Branches · Live Oversight",
    accent: "#2dd4bf",
    introDuration: "2:15",
    views: [
      {
        label: "Executive BI",
        src: "/projects/shariah-support-services/command-center-analytics.jpg",
        alt: "Shariah Support & Services executive compliance analytics",
      },
      {
        label: "Field Mobile App",
        src: "/projects/shariah-support-services/field-audit-mobile.jpg",
        alt: "Scholar mobile field audit, photo evidence and daily activity app",
      },
      {
        label: "How It Connects",
        src: "/projects/shariah-support-services/system-flow.jpg",
        alt: "Field mobile app synced live to the management command center",
      },
      {
        label: "Intro Film",
        src: "/projects/shariah-support-services/intro-poster.jpg",
        alt: "Shariah Support & Services walkthrough poster",
      },
    ],
  },
  {
    slug: "dineora",
    shortName: "Dineora POS",
    domain: "Restaurants & Catering",
    name: "Dineora — Restaurant Platform",
    stackLine: "Fast Table Billing · Live Kitchen Screen · Instant Sold-Out Alerts · Customer Loyalty",
    proofBadge: "Faster Service · Multi-Branch",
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
    domain: "Law Firms & Advocates",
    name: "Case Management Portal",
    stackLine: "Never Miss a Court Hearing · 1-Click Printable Cause Lists · Instant Client WhatsApp Alerts",
    proofBadge: "Zero Missed Dates · All Districts",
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
        label: "Intro Film",
        src: "/projects/case-management/intro-poster.jpg",
        alt: "Case Management System product film poster",
      },
    ],
  },
  {
    slug: "omni-rest",
    shortName: "OmniREST",
    domain: "For Engineering Teams",
    name: "OmniREST API Engine",
    stackLine: "Launch Secure Backend APIs in Minutes Instead of Weeks · Built-in Docs & Guardrails",
    proofBadge: "Ship 10× Faster · Open-Source",
    accent: "#c084fc",
    introDuration: "1:06",
    views: [
      {
        label: "How It Works",
        src: "/projects/omni-rest/system-flow.jpeg",
        alt: "OmniREST instant backend API generation overview",
      },
      {
        label: "Queries & Filters",
        src: "/projects/omni-rest/adapters-and-queries.jpeg",
        alt: "OmniREST automatic filtering, reporting and pagination",
      },
      {
        label: "Security & Docs",
        src: "/projects/omni-rest/security-and-openapi.jpeg",
        alt: "OmniREST built-in security controls and interactive docs",
      },
      {
        label: "Intro Film",
        src: "/projects/omni-rest/intro-poster.jpeg",
        alt: "OmniREST product film poster",
      },
    ],
  },
  {
    slug: "retail-pos",
    shortName: "Retail POS",
    domain: "Shops & Hardware Counters",
    name: "Al Madina Retail POS",
    stackLine: "Keep Billing Without Internet · Error-Free Customer Khata · Thermal Slips & Owner Profit",
    proofBadge: "100% Offline · Zero Monthly Fees",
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
        alt: "Fast counter billing, thermal receipt and customer Khata ledger",
      },
      {
        label: "Hisaab & Stock",
        src: "/projects/retail-pos/hisaab-and-inventory.jpg",
        alt: "Variant inventory, supplier payables and PIN-locked owner profit",
      },
      {
        label: "Intro Film",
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
  const [loadedSlides, setLoadedSlides] = useState<number[]>([0]);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIndexRef = useRef<number>(0);
  const mountedRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  // Preload adjacent deck cards after initial paint so LCP downloads only 1 hero image
  useEffect(() => {
    const nextIdx = (activeIndex + 1) % TOTAL;
    const prevIdx = (activeIndex - 1 + TOTAL) % TOTAL;

    const addNeeded = () => {
      setLoadedSlides((prev) => {
        const set = new Set(prev);
        let changed = false;
        for (const candidate of [activeIndex, nextIdx, prevIdx]) {
          if (!set.has(candidate)) {
            set.add(candidate);
            changed = true;
          }
        }
        return changed ? Array.from(set) : prev;
      });
    };

    if (activeIndex !== 0) {
      addNeeded();
      return;
    }

    const id =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(addNeeded, { timeout: 1500 })
        : window.setTimeout(addNeeded, 800);

    return () => {
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(id);
      } else {
        window.clearTimeout(id);
      }
    };
  }, [activeIndex]);

  // Tactile drag state (pointer events — works with mouse, trackpad & mobile touch)
  const dragRef = useRef<{
    active: boolean;
    locked: "none" | "horizontal" | "vertical";
    pointerId: number;
    startX: number;
    startY: number;
    startTime: number;
    lastX: number;
    dx: number;
  }>({
    active: false,
    locked: "none",
    pointerId: -1,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    dx: 0,
  });

  // Stores the exact release vector when a drag commits a card switch so GSAP continues seamlessly
  const throwExitRef = useRef<{ dx: number; dir: number } | null>(null);

  const isPlaying = !paused && !reducedMotion && !hovered && !modalOpen && !dragging;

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
    const throwExit = throwExitRef.current;
    throwExitRef.current = null;

    cards.forEach((el, i) => {
      if (!el) return;
      const nextOffset = getRelativeOffset(i, activeIndex);
      const target = getSlotStyle(nextOffset);

      if (i === prevIdx) {
        // Outgoing front card: drops smoothly DOWN (or continues from drag release vector)
        gsap.set(el, { zIndex: 40 });
        tl.to(
          el,
          throwExit
            ? {
                x: throwExit.dx + throwExit.dir * 120,
                y: 84,
                scale: 0.9,
                rotation: throwExit.dir * 9,
                rotateX: -5,
                opacity: 0,
                filter: "brightness(0.7)",
                duration: 0.48,
                ease: "power3.out",
                force3D: true,
                onComplete: () => {
                  gsap.set(el, {
                    x: 0,
                    rotation: 0,
                    ...target,
                    force3D: true,
                  });
                },
              }
            : {
                x: 0,
                y: 68,
                scale: 0.92,
                rotation: 0,
                rotateX: -6,
                opacity: 0,
                filter: "brightness(0.7)",
                duration: 0.56,
                ease: "power3.inOut",
                force3D: true,
                onComplete: () => {
                  gsap.set(el, {
                    x: 0,
                    rotation: 0,
                    ...target,
                    force3D: true,
                  });
                },
              },
          0,
        );
      } else if (i === activeIndex) {
        // Incoming card from behind: rises smoothly UP from its current/peeking slot into front focus
        const currentY = Number(gsap.getProperty(el, "y")) || -18;
        const currentScale = Number(gsap.getProperty(el, "scale")) || 0.95;
        const currentOpacity = Number(gsap.getProperty(el, "opacity")) || 0.8;
        const startY = throwExit ? currentY : currentY > -8 ? -20 : currentY;
        gsap.set(el, { zIndex: 30 });
        tl.fromTo(
          el,
          {
            x: 0,
            rotation: 0,
            y: startY,
            scale: throwExit ? currentScale : 0.945,
            rotateX: throwExit ? 0 : 2,
            opacity: throwExit ? Math.max(currentOpacity, 0.78) : 0.78,
            filter: throwExit ? "brightness(0.9)" : "brightness(0.76)",
          },
          {
            x: 0,
            rotation: 0,
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            filter: "brightness(1)",
            duration: throwExit ? 0.52 : 0.72,
            ease: "expo.out",
            force3D: true,
          },
          0.02,
        );
      } else {
        // All remaining deck cards glide smoothly to their new depth slot
        gsap.set(el, { zIndex: target.zIndex });
        tl.to(
          el,
          {
            x: 0,
            rotation: 0,
            y: target.y,
            scale: target.scale,
            rotateX: 0,
            opacity: target.opacity,
            filter: target.filter,
            duration: 0.62,
            ease: "expo.out",
            force3D: true,
          },
          0.03,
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

  // Tactile horizontal drag / swipe handlers on the front card
  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      // Ignore right-click or clicks on buttons/links inside the card
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a")) return;

      dragRef.current = {
        active: true,
        locked: "none",
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        lastX: e.clientX,
        dx: 0,
      };
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;

      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (d.locked === "none") {
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.1) {
          // Vertical scroll intent on mobile — bail immediately so page scrolls naturally
          d.locked = "vertical";
          d.active = false;
          return;
        }
        d.locked = "horizontal";
        setDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      }

      if (d.locked !== "horizontal") return;
      d.dx = dx;
      d.lastX = e.clientX;

      const frontEl = cardRefs.current[activeIndex];
      const nextEl = cardRefs.current[(activeIndex + 1) % TOTAL];
      const next2El = cardRefs.current[(activeIndex + 2) % TOTAL];
      const progress = Math.min(Math.abs(dx) / 160, 1);

      if (frontEl) {
        gsap.set(frontEl, {
          x: dx,
          y: Math.abs(dx) * 0.14,
          rotation: dx * 0.032,
          scale: 1 - progress * 0.045,
          force3D: true,
        });
      }

      // Live-scrub the peeking card behind upward as the user pulls the front card
      if (nextEl) {
        gsap.set(nextEl, {
          y: -15 + progress * 12,
          scale: 0.955 + progress * 0.038,
          opacity: 0.88 + progress * 0.1,
          filter: `brightness(${0.74 + progress * 0.22})`,
          force3D: true,
        });
      }

      if (next2El) {
        gsap.set(next2El, {
          y: -28 + progress * 10,
          scale: 0.91 + progress * 0.035,
          opacity: 0.56 + progress * 0.24,
          force3D: true,
        });
      }
    },
    [activeIndex],
  );

  const finishDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active || d.pointerId !== e.pointerId) return;

      const wasHorizontal = d.locked === "horizontal";
      const dx = d.dx;
      const elapsed = Math.max(performance.now() - d.startTime, 16);
      const velocity = dx / elapsed; // px per ms

      d.active = false;
      d.locked = "none";
      if (wasHorizontal) {
        setDragging(false);
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      } else {
        return;
      }

      const shouldCommit = Math.abs(dx) > 64 || Math.abs(velocity) > 0.42;

      if (shouldCommit) {
        const dir = dx < 0 ? -1 : 1;
        throwExitRef.current = { dx, dir };
        // Swipe left (dx < 0) advances to next card; swipe right goes to previous card
        switchTo(dx < 0 ? activeIndex + 1 : activeIndex - 1);
      } else {
        // Elastic spring snap-back if user didn't drag far enough
        const frontEl = cardRefs.current[activeIndex];
        const nextEl = cardRefs.current[(activeIndex + 1) % TOTAL];
        const next2El = cardRefs.current[(activeIndex + 2) % TOTAL];

        if (frontEl) {
          gsap.to(frontEl, {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.52,
            ease: "elastic.out(1, 0.72)",
            force3D: true,
          });
        }
        if (nextEl) {
          const slot1 = getSlotStyle(1);
          gsap.to(nextEl, {
            y: slot1.y,
            scale: slot1.scale,
            opacity: slot1.opacity,
            filter: slot1.filter,
            duration: 0.42,
            ease: "power3.out",
            force3D: true,
          });
        }
        if (next2El) {
          const slot2 = getSlotStyle(2);
          gsap.to(next2El, {
            y: slot2.y,
            scale: slot2.scale,
            opacity: slot2.opacity,
            filter: slot2.filter,
            duration: 0.42,
            ease: "power3.out",
            force3D: true,
          });
        }
      }
    },
    [activeIndex, switchTo],
  );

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
              className={`srCard${isFront ? " isFront" : ""}${isFront && dragging ? " isDragging" : ""}`}
              aria-hidden={!isFront}
              style={{ ["--card-accent" as string]: sys.accent }}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? finishDrag : undefined}
              onPointerCancel={isFront ? finishDrag : undefined}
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
                {loadedSlides.includes(idx) || isFront ? (
                  <Image
                    key={currentView.src}
                    src={currentView.src}
                    alt={currentView.alt}
                    width={1280}
                    height={720}
                    sizes="(max-width: 980px) 92vw, 680px"
                    quality={80}
                    priority={idx === 0}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    className="srMediaImg"
                    draggable={false}
                  />
                ) : (
                  <div className="srMediaImg" aria-hidden="true" />
                )}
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

      {/* Subtle swipe cue on mobile & touch screens */}
      <div className="srSwipeHint" aria-hidden="true">
        <span>← Drag or swipe card to switch →</span>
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
