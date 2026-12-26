"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Play, X } from "lucide-react";
import "./intro-video-lightbox.css";

export type IntroVideoEntry = {
  slug: string;
  title: string;
  kicker: string;
  duration: string;
  posterSrc: string;
  videoSrc: string;
  accent: string;
};

export const INTRO_VIDEOS: Record<string, IntroVideoEntry> = {
  "membership-management": {
    slug: "membership-management",
    title: "MMS — Enterprise Gym & Club Operating System",
    kicker: "Gym & Club OS",
    duration: "1:30 walkthrough",
    posterSrc: "/projects/membership-management/intro-poster.jpeg",
    videoSrc: "/projects/membership-management/intro.mp4",
    accent: "#a3e635",
  },
  "server-command-center": {
    slug: "server-command-center",
    title: "Server Command Center v1.6 — Fleet Cockpit Film",
    kicker: "Infrastructure & DevOps",
    duration: "1:00 film",
    posterSrc: "/projects/server-command-center/intro-poster.png",
    videoSrc: "/projects/server-command-center/intro.mp4",
    accent: "#38bdf8",
  },
  "shariah-support-services": {
    slug: "shariah-support-services",
    title: "Shariah Support & Services — System Walkthrough",
    kicker: "Banking Operations",
    duration: "2:15 walkthrough",
    posterSrc: "/projects/shariah-support-services/intro-poster.jpg",
    videoSrc: "/projects/shariah-support-services/intro.mp4",
    accent: "#2dd4bf",
  },
  dineora: {
    slug: "dineora",
    title: "Dineora — Friday Night Platform Film",
    kicker: "Hospitality POS & KDS",
    duration: "2:00 film",
    posterSrc: "/projects/dineora/intro-poster.jpg",
    videoSrc: "/projects/dineora/intro.mp4",
    accent: "#fb923c",
  },
  "case-management": {
    slug: "case-management",
    title: "Case Management — Court Calendar, Diary & WhatsApp",
    kicker: "Legal Operations",
    duration: "1:20 walkthrough",
    posterSrc: "/projects/case-management/intro-poster.jpg",
    videoSrc: "/projects/case-management/intro.mp4",
    accent: "#f59e0b",
  },
  "omni-rest": {
    slug: "omni-rest",
    title: "Omni REST v0.5 — From Prisma Schema to Production API",
    kicker: "Developer Tooling",
    duration: "1:06 film",
    posterSrc: "/projects/omni-rest/intro-poster.jpeg",
    videoSrc: "/projects/omni-rest/intro.mp4",
    accent: "#c084fc",
  },
  "retail-pos": {
    slug: "retail-pos",
    title: "Al Madina Retail POS — Offline Counter, Khata & Inventory",
    kicker: "Offline-First Retail",
    duration: "1:00 film",
    posterSrc: "/projects/retail-pos/intro-poster.jpg",
    videoSrc: "/projects/retail-pos/intro.mp4",
    accent: "#34d399",
  },
  "full-retail-erp": {
    slug: "full-retail-erp",
    title: "Full Retail ERP — From the First Scan to the Final Entry",
    kicker: "Enterprise Retail ERP",
    duration: "1:50 film",
    posterSrc: "/projects/full-retail-erp/intro-poster.jpg",
    videoSrc: "/projects/full-retail-erp/intro.mp4",
    accent: "#a78bfa",
  },
};

const OPEN_EVENT = "falah:open-intro";
export const INTRO_MODAL_STATE_EVENT = "falah:intro-modal-state";

export function openProjectIntro(slug: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { slug } }));
}

export function IntroVideoLightbox() {
  const [active, setActive] = useState<IntroVideoEntry | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const closeModal = useCallback(() => {
    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    if (videoRef.current) {
      videoRef.current.pause();
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!backdrop || !dialog || reduced) {
      setActive(null);
      return;
    }

    gsap
      .timeline({
        onComplete: () => setActive(null),
      })
      .to(dialog, {
        y: 18,
        scale: 0.95,
        opacity: 0,
        duration: 0.22,
        ease: "power2.in",
      })
      .to(backdrop, { opacity: 0, duration: 0.2 }, "<");
  }, []);

  // Listen for programmatic open events + delegated clicks on [data-play-intro] buttons in Selected Work cards
  useEffect(() => {
    const handleOpen = (e: Event) => {
      const slug = (e as CustomEvent<{ slug?: string }>).detail?.slug;
      if (slug && INTRO_VIDEOS[slug]) {
        setActive(INTRO_VIDEOS[slug]);
      }
    };

    const handleDelegatedClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const btn = target?.closest<HTMLElement>("[data-play-intro]");
      if (!btn) return;
      const slug = btn.dataset.playIntro;
      if (slug && INTRO_VIDEOS[slug]) {
        e.preventDefault();
        e.stopPropagation();
        setActive(INTRO_VIDEOS[slug]);
      }
    };

    window.addEventListener(OPEN_EVENT, handleOpen);
    document.addEventListener("click", handleDelegatedClick, true);
    return () => {
      window.removeEventListener(OPEN_EVENT, handleOpen);
      document.removeEventListener("click", handleDelegatedClick, true);
    };
  }, []);

  // Animate entrance, lock scroll, notify showcase reels, handle Escape
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent(INTRO_MODAL_STATE_EVENT, {
        detail: { open: Boolean(active) },
      }),
    );
    if (!active) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const backdrop = backdropRef.current;
    const dialog = dialogRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (backdrop && dialog && !reduced) {
      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.26, ease: "power2.out" },
      );
      gsap.fromTo(
        dialog,
        { y: 26, scale: 0.94, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.38, ease: "power3.out" },
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active, closeModal]);

  if (!active) return null;

  return (
    <div
      ref={backdropRef}
      className="introModalBackdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${active.title} intro video`}
      style={{ ["--intro-accent" as string]: active.accent }}
      onClick={(e) => {
        if (e.target === backdropRef.current) closeModal();
      }}
    >
      <div ref={dialogRef} className="introModalDialog">
        <div className="introModalHead">
          <div className="introModalTitle">
            <span className="introModalBadge">
              <Play size={11} fill="currentColor" aria-hidden="true" />
              {active.kicker} · {active.duration}
            </span>
            <h3>{active.title}</h3>
          </div>
          <div className="introModalActions">
            <a
              className="introModalCaseLink"
              href={`/work/${active.slug}`}
              onClick={closeModal}
            >
              Full case study
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="introModalClose"
              onClick={closeModal}
              aria-label="Close intro video"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="introModalVideoWrap">
          <video
            ref={videoRef}
            key={active.videoSrc}
            className="introModalVideo"
            src={active.videoSrc}
            poster={active.posterSrc}
            controls
            autoPlay
            playsInline
          />
        </div>
      </div>
    </div>
  );
}
