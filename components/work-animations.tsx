"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  BarChart3,
  Cpu,
  Layers,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { WorkProjectFaq, WorkProjectModule } from "@/data/work-projects";
import { useSiteMotionPaused } from "@/components/use-site-motion-paused";
import "./work-animations.css";

gsap.registerPlugin(ScrollTrigger);
if (typeof window !== "undefined") {
  window.__ftSyncScrollTrigger = () => ScrollTrigger.update();
}

/* -------------------------------------------------------------------------- */
/* 1. Falah Tech Ripple Reveal (ported faithfully from Falah Tech Ripple Reveal) */
/* -------------------------------------------------------------------------- */
export function RippleRevealTransition({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLElement>(null);
  const motionPaused = useSiteMotionPaused();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const pinned = pinnedRef.current;
    const reveal = revealRef.current;
    if (!wrapper || !pinned || !reveal) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || motionPaused) {
      reveal.style.marginTop = "";
      reveal.style.clipPath = "";
      return;
    }

    const ctx = gsap.context(() => {
      const revealLayers = Array.from(
        pinned.querySelectorAll<SVGCircleElement>(
          ".falahtech-reveal-layers circle",
        ),
      );
      if (revealLayers.length === 0) return;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      const layerSpacing = Math.max(viewportWidth * 0.06875, 48);
      const finalLayerIndex = revealLayers.length - 1;
      const fullCoverRadius = Math.hypot(viewportWidth / 2, viewportHeight) + 2;
      const outerLayerMaxRadius =
        fullCoverRadius + finalLayerIndex * layerSpacing;
      const finalLayerStartProgress =
        (finalLayerIndex * layerSpacing) / outerLayerMaxRadius;

      const revealEntryOffset = viewportHeight * 0.88;
      const pinScrollDistance =
        revealEntryOffset / (1 - finalLayerStartProgress);

      reveal.style.marginTop = `${Math.max(0, pinScrollDistance - viewportHeight)}px`;
      reveal.style.clipPath = "circle(0px at 50% 100%)";

      ScrollTrigger.create({
        trigger: pinned,
        start: "top top",
        end: `+=${pinScrollDistance}`,
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const outerLayerRadius = outerLayerMaxRadius * progress;

          revealLayers.forEach((layer, index) => {
            const layerRadius = Math.max(
              0,
              outerLayerRadius - index * layerSpacing,
            );
            layer.setAttribute("r", String(layerRadius));
          });

          const finalLayerRadius = Math.max(
            0,
            outerLayerRadius - finalLayerIndex * layerSpacing,
          );
          const revealSectionTop = pinScrollDistance * (1 - progress);
          const clipCenterY = viewportHeight - revealSectionTop;

          if (progress >= 0.995) {
            reveal.style.clipPath = "none";
          } else {
            reveal.style.clipPath = `circle(${finalLayerRadius}px at 50% ${clipCenterY}px)`;
          }
        },
      });
    }, wrapper);

    return () => {
      ctx.revert();
      reveal.style.marginTop = "";
      reveal.style.clipPath = "";
    };
  }, [motionPaused]);

  return (
    <div className="ftRippleWrap" ref={wrapperRef}>
      <section className="falahtech-pinned" ref={pinnedRef}>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
        <span className="ftRippleHint" aria-hidden="true">
          Scroll to open the system breakdown ↓
        </span>

        <svg
          className="falahtech-reveal-layers"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
          <circle cx="50%" cy="100%" r="0" />
        </svg>
      </section>

      <section className="falahtech-reveal" ref={revealRef}>
        {children}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Falah Tech Snake Timeline (ported faithfully from Falah Tech Snake Timeline) */
/* -------------------------------------------------------------------------- */
const SNAKE_ICONS = [Workflow, Layers, Cpu, BarChart3, ShieldCheck, Activity];

function splitTitleIntoTwoWords(tag: string): [string, string] {
  // Handle structured "Left · Right" labels cleanly (e.g. "Pillar 1 · Exclusive POS")
  if (tag.includes("·")) {
    const [leftPart, rightPart] = tag.split("·").map((s) => s.trim());
    if (leftPart && rightPart) {
      return [leftPart, rightPart];
    }
  }
  // Handle "A & B" or "A, B & C" cleanly without dropping '&' or leaving trailing commas
  if (tag.includes("&")) {
    const [leftPart, rightPart] = tag.split("&").map((s) => s.replace(/,\s*$/, "").trim());
    if (leftPart && rightPart) {
      return [leftPart, rightPart];
    }
  }
  const words = tag
    .replace(/,/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length >= 2) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
  }
  return [words[0] ?? "Stage", "Flow"];
}

function getSnakePathData(points: [number, number][]) {
  let pathData = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const previous = points[i - 1] || points[i];
    const current = points[i];
    const next = points[i + 1];
    const afterNext = points[i + 2] || next;

    const control1X = current[0] + (next[0] - previous[0]) / 6;
    const control1Y = current[1] + (next[1] - previous[1]) / 6;
    const control2X = next[0] - (afterNext[0] - current[0]) / 6;
    const control2Y = next[1] - (afterNext[1] - current[1]) / 6;

    pathData += ` C ${control1X} ${control1Y}, ${control2X} ${control2Y}, ${next[0]} ${next[1]}`;
  }
  return pathData;
}

export function SnakeWorkflowTimeline({
  modules,
}: {
  modules: WorkProjectModule[];
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const anchorRef = useRef<SVGCircleElement>(null);
  const motionPaused = useSiteMotionPaused();

  // Build snake control points proportional to module count (3 or 4 modules)
  const viewWidth = 1400;
  const stepY = 460;
  const viewHeight = 260 + modules.length * stepY + 240;

  const pathPoints: [number, number][] = [[1080, 140]];
  const nodePointIndices: number[] = [];

  modules.forEach((_, idx) => {
    const yMid = 340 + idx * stepY;
    const xNode = idx % 2 === 0 ? 780 : 620;
    const xCurve = idx % 2 === 0 ? 1040 : 360;
    pathPoints.push([xCurve, yMid - 140]);
    nodePointIndices.push(pathPoints.length);
    pathPoints.push([xNode, yMid]);
  });
  pathPoints.push([modules.length % 2 === 0 ? 960 : 440, viewHeight - 100]);

  useEffect(() => {
    const section = sectionRef.current;
    const svg = svgRef.current;
    const trackPath = trackRef.current;
    const progressPath = progressRef.current;
    const anchorPoint = anchorRef.current;
    if (!section || !svg || !trackPath || !progressPath || !anchorPoint) return;

    const pathData = getSnakePathData(pathPoints);
    const strokeWidth = 14;

    svg.setAttribute("viewBox", `0 0 ${viewWidth} ${viewHeight}`);
    svg.style.aspectRatio = `${viewWidth} / ${viewHeight}`;
    [trackPath, progressPath].forEach((path) => {
      path.setAttribute("d", pathData);
      path.setAttribute("stroke-width", String(strokeWidth));
    });

    const [anchorX, anchorY] = pathPoints[0];
    anchorPoint.setAttribute("cx", String(anchorX));
    anchorPoint.setAttribute("cy", String(anchorY));
    anchorPoint.setAttribute("r", String(strokeWidth * 1.15));

    const serviceElements = Array.from(
      section.querySelectorAll<HTMLElement>(".falahtech-service"),
    );

    serviceElements.forEach((element, idx) => {
      const pointIndex = nodePointIndices[idx];
      const [x, y] = pathPoints[pointIndex];
      element.style.left = `${(x / viewWidth) * 100}%`;
      element.style.top = `${(y / viewHeight) * 100}%`;
    });

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || motionPaused) {
      progressPath.style.strokeDasharray = "";
      progressPath.style.strokeDashoffset = "";
      return;
    }

    const ctx = gsap.context(() => {
      const pathLength = progressPath.getTotalLength();
      const pathSampleCount = 600;
      const pathSamples: { length: number; height: number }[] = [];

      for (let i = 0; i <= pathSampleCount; i += 1) {
        const length = (i / pathSampleCount) * pathLength;
        const point = progressPath.getPointAtLength(length);
        pathSamples.push({ length, height: point.y });
      }

      const getLengthAtHeight = (height: number) => {
        const nextIndex = pathSamples.findIndex(
          (sample) => sample.height >= height,
        );
        if (nextIndex === -1) return pathLength;
        if (nextIndex === 0) return 0;

        const before = pathSamples[nextIndex - 1];
        const after = pathSamples[nextIndex];
        const blend = (height - before.height) / (after.height - before.height);
        return before.length + (after.length - before.length) * blend;
      };

      gsap.set(progressPath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      const closedWordOffset = "3.5vw";

      const services = serviceElements.map((element, idx) => {
        const [, y] = pathPoints[nodePointIndices[idx]];
        const icon = element.querySelector<HTMLElement>(
          ".falahtech-service-icon",
        );
        const words = element.querySelectorAll<HTMLElement>(
          ".falahtech-service-word",
        );
        const leftWord = element.querySelector<HTMLElement>(
          ".falahtech-service-word-left",
        );
        const rightWord = element.querySelector<HTMLElement>(
          ".falahtech-service-word-right",
        );
        const sub = element.querySelector<HTMLElement>(
          ".falahtech-service-sub",
        );

        if (icon) gsap.set(icon, { scale: 0, rotate: -20 });
        if (leftWord) gsap.set(leftWord, { x: closedWordOffset });
        if (rightWord) gsap.set(rightWord, { x: `-${closedWordOffset}` });
        if (sub) gsap.set(sub, { opacity: 0, y: 10 });

        return {
          icon,
          words,
          leftWord,
          rightWord,
          sub,
          triggerHeight: y,
          isActive: false,
        };
      });

      const showService = (service: (typeof services)[number]) => {
        gsap.to(service.words, {
          x: 0,
          duration: 0.9,
          ease: "elastic.out(1, 0.5)",
          overwrite: true,
        });

        if (service.icon) {
          gsap.to(service.icon, {
            scale: 1,
            rotate: 0,
            duration: 0.6,
            delay: 0.08,
            ease: "back.out(2)",
            overwrite: true,
          });
        }

        if (service.sub) {
          gsap.to(service.sub, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay: 0.16,
            ease: "power2.out",
            overwrite: true,
          });
        }
      };

      const hideService = (service: (typeof services)[number]) => {
        if (service.icon) {
          gsap.to(service.icon, {
            scale: 0,
            rotate: -20,
            duration: 0.3,
            ease: "power2.in",
            overwrite: true,
          });
        }

        if (service.sub) {
          gsap.to(service.sub, {
            opacity: 0,
            y: 10,
            duration: 0.25,
            ease: "power2.in",
            overwrite: true,
          });
        }

        const closeWords = {
          duration: 0.4,
          delay: 0.2,
          ease: "power2.inOut",
          overwrite: true,
        };

        if (service.leftWord)
          gsap.to(service.leftWord, { x: closedWordOffset, ...closeWords });
        if (service.rightWord)
          gsap.to(service.rightWord, {
            x: `-${closedWordOffset}`,
            ...closeWords,
          });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom 55%",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const currentHeight = self.progress * viewHeight;
          gsap.set(progressPath, {
            strokeDashoffset: pathLength - getLengthAtHeight(currentHeight),
          });

          services.forEach((service) => {
            const shouldBeActive = currentHeight >= service.triggerHeight;
            if (shouldBeActive === service.isActive) return;

            service.isActive = shouldBeActive;
            if (shouldBeActive) {
              showService(service);
            } else {
              hideService(service);
            }
          });
        },
      });

      // Refresh ScrollTrigger once images above settle so trigger positions never drift
      const onWinLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onWinLoad);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 500);
      return () => {
        window.removeEventListener("load", onWinLoad);
        window.clearTimeout(refreshTimer);
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, [modules, motionPaused]);

  return (
    <div className="falahtech-timeline" ref={sectionRef}>
      <svg
        className="falahtech-timeline-svg"
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path className="falahtech-timeline-track" ref={trackRef} />
        <path className="falahtech-timeline-progress" ref={progressRef} />
        <circle className="falahtech-timeline-anchor" ref={anchorRef} />
      </svg>

      {modules.map((mod, idx) => {
        const [leftWord, rightWord] = splitTitleIntoTwoWords(mod.tag);
        const IconComp = SNAKE_ICONS[idx % SNAKE_ICONS.length];

        return (
          <div className="falahtech-service" key={mod.number}>
            <span className="falahtech-service-word falahtech-service-word-left">
              {leftWord}
            </span>
            <div className="falahtech-service-icon" aria-hidden="true">
              <IconComp size={34} strokeWidth={2} />
            </div>
            <span className="falahtech-service-word falahtech-service-word-right">
              {rightWord}
            </span>
            <div className="falahtech-service-sub">
              <span>{mod.number}</span>
              <b>{mod.metricValue}</b>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Sticky Module Cards (with framed live workflow screens)                  */
/* -------------------------------------------------------------------------- */
export function StickyModuleCards({
  modules,
}: {
  modules: WorkProjectModule[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const motionPaused = useSiteMotionPaused();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isCompact = window.matchMedia("(max-width: 760px)").matches;
    if (prefersReduced || motionPaused || isCompact) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".ftStickyCard");
      if (cards.length < 2) return;

      const lastCard = cards[cards.length - 1];
      const getPinTop = () => getComputedStyle(cards[0]).top || "96px";

      cards.forEach((card, index) => {
        const depth = cards.length - 1 - index;
        if (depth <= 0) return;

        const scrollConfig: ScrollTrigger.Vars = {
          trigger: card,
          start: () => `top ${getPinTop()}`,
          endTrigger: lastCard,
          end: () => `top ${getPinTop()}`,
          scrub: true,
          invalidateOnRefresh: true,
        };

        gsap.to(card, {
          scale: Math.max(0.86, 1 - 0.045 * depth),
          y: -16 * depth,
          ease: "none",
          scrollTrigger: scrollConfig,
        });

        const veil = card.querySelector<HTMLElement>(".ftStickyVeil");
        if (veil) {
          gsap.to(veil, {
            opacity: Math.min(0.42, 0.14 * depth),
            ease: "none",
            scrollTrigger: { ...scrollConfig },
          });
        }
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [modules, motionPaused]);

  return (
    <div className="ftStickyStack" ref={containerRef}>
      {modules.map((mod) => (
        <article
          className={`ftStickyCard ftStickyCard--${mod.tone}`}
          key={mod.number}
        >
          <div className="ftStickyVeil" aria-hidden="true" />
          <div className="ftStickyHead">
            <div className="ftStickyMeta">
              <span className="ftStickyNum">{mod.number}</span>
              <span className="ftStickyTag">{mod.tag}</span>
            </div>
            <div className="ftStickyMetric">
              <small>{mod.metricLabel}</small>
              <strong>{mod.metricValue}</strong>
            </div>
          </div>
          <div className="ftStickyBody">
            <div className="ftStickyCopy">
              <h3>{mod.title}</h3>
              <p>{mod.summary}</p>
              <div className="ftStickyPills">
                <span>Step {mod.number}</span>
                <span>{mod.metricValue}</span>
              </div>
            </div>
            <div
              className="ftModuleScreen"
              aria-label={`${mod.title} workflow preview`}
            >
              <div className="ftModuleScreenBar">
                <span className="ftScreenDots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <b>{mod.tag}</b>
                <em>Live workflow</em>
              </div>
              <div className="ftModuleScreenFlow">
                <div className="ftFlowBadge">
                  <small>Stage</small>
                  <strong>{mod.number}</strong>
                </div>
                <span className="ftFlowArrow" aria-hidden="true">
                  →
                </span>
                <div className="ftFlowBadge ftFlowBadge--accent">
                  <small>{mod.metricLabel}</small>
                  <strong>{mod.metricValue}</strong>
                </div>
              </div>
              <ul className="ftModuleScreenRows">
                {mod.bullets.map((bullet, idx) => (
                  <li key={bullet}>
                    <span className="ftRowCheck" aria-hidden="true">
                      ✓
                    </span>
                    <span className="ftRowText">{bullet}</span>
                    <span className="ftRowState">
                      {idx === 0 ? "Active" : idx === 1 ? "Synced" : "Verified"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Falah Tech Chat FAQ (ported faithfully from Falah Tech Chat FAQ)         */
/* -------------------------------------------------------------------------- */
export function ChatFaq({ faqs }: { faqs: WorkProjectFaq[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const motionPaused = useSiteMotionPaused();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || motionPaused) return;

    const ctx = gsap.context(() => {
      const messages = Array.from(
        container.querySelectorAll<HTMLElement>(".falahtech-faq-msg"),
      );

      messages.forEach((message) => {
        const faqRow = message.parentElement;
        const typingIndicator = message.querySelector<HTMLElement>(
          ".falahtech-faq-typing",
        );
        const messageCopy = message.querySelectorAll<HTMLElement>(
          ".falahtech-faq-content p",
        );
        if (!faqRow || !typingIndicator) return;

        // Measure natural expanded dimensions first (exact Falah Tech Chat FAQ pattern)
        const expandedWidth = message.offsetWidth;
        message.style.width = `${expandedWidth}px`;
        const expandedHeight = message.offsetHeight;
        faqRow.style.minHeight = `${expandedHeight}px`;

        gsap.set(message, {
          width: 64,
          height: 64,
          borderRadius: "50%",
          padding: 0,
          scale: 0,
        });
        gsap.set(messageCopy, { opacity: 0 });
        gsap.set(typingIndicator, { autoAlpha: 1 });

        let collapseWhenDone = false;

        const enterTimeline = gsap.timeline({ paused: true });
        enterTimeline.to(message, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });

        const expandTimeline = gsap.timeline({
          paused: true,
          onReverseComplete: () => {
            if (collapseWhenDone) {
              collapseWhenDone = false;
              enterTimeline.reverse();
            }
          },
        });

        expandTimeline
          .to(typingIndicator, {
            autoAlpha: 0,
            duration: 0.2,
          })
          .to(message, {
            width: expandedWidth,
            borderRadius: "2rem",
            paddingLeft: "2rem",
            paddingRight: "2rem",
            duration: 0.4,
            ease: "power3.inOut",
          })
          .to(
            message,
            {
              height: expandedHeight,
              paddingTop: "1.5rem",
              paddingBottom: "1.5rem",
              duration: 0.4,
              ease: "power3.inOut",
            },
            "-=0.2",
          )
          .to(
            messageCopy,
            {
              opacity: 1,
              duration: 0.3,
              stagger: 0.05,
            },
            "-=0.25",
          );

        ScrollTrigger.create({
          trigger: faqRow,
          start: "top 94%",
          onEnter: () => {
            collapseWhenDone = false;
            enterTimeline.play();
          },
          onLeaveBack: () => {
            if (expandTimeline.progress() > 0) {
              collapseWhenDone = true;
            } else {
              enterTimeline.reverse();
            }
          },
        });

        ScrollTrigger.create({
          trigger: faqRow,
          start: "top 86%",
          onEnter: () => expandTimeline.play(),
          onLeaveBack: () => expandTimeline.reverse(),
        });
      });

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600);
      return () => window.clearTimeout(refreshTimer);
    }, container);

    return () => {
      ctx.revert();
      // Reset any inline measured dimensions on cleanup
      container
        .querySelectorAll<HTMLElement>(".falahtech-faq-msg")
        .forEach((msg) => {
          msg.style.width = "";
          msg.style.height = "";
          if (msg.parentElement) msg.parentElement.style.minHeight = "";
        });
    };
  }, [faqs, motionPaused]);

  return (
    <div className="falahtech-faq-container" ref={containerRef}>
      {faqs.map((faq) => (
        <div className="falahtech-faq-item" key={faq.question}>
          <div className="falahtech-faq-row falahtech-faq-q-slot">
            <div className="falahtech-faq-msg falahtech-faq-question">
              <div className="falahtech-faq-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="falahtech-faq-content">
                <p>{faq.question}</p>
              </div>
            </div>
          </div>

          <div className="falahtech-faq-row falahtech-faq-a-slot">
            <div className="falahtech-faq-msg falahtech-faq-answer">
              <div className="falahtech-faq-typing" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="falahtech-faq-content">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
