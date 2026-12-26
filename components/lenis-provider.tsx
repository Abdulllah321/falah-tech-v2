"use client";

import { useEffect } from "react";
import { useSiteMotionPaused } from "@/components/use-site-motion-paused";

declare global {
  interface Window {
    __ftSyncScrollTrigger?: () => void;
  }
}

export function LenisProvider() {
  const motionPaused = useSiteMotionPaused();

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || motionPaused) return;

    let cancelled = false;
    let rafId = 0;
    let destroyLenis: (() => void) | null = null;

    const init = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        allowNestedScroll: true,
        prevent: (node) =>
          node.tagName === "TEXTAREA" ||
          Boolean(
            node.closest?.(
              "[data-lenis-prevent], .aiDrawer, .ivlBackdrop, .ivlDialog",
            ),
          ),
      });

      const onScroll = () => {
        window.__ftSyncScrollTrigger?.();
      };
      lenis.on("scroll", onScroll);

      const loop = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);

      destroyLenis = () => {
        window.cancelAnimationFrame(rafId);
        lenis.off("scroll", onScroll);
        lenis.destroy();
      };
    };

    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(() => void init(), { timeout: 1400 })
        : window.setTimeout(() => void init(), 450);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      destroyLenis?.();
    };
  }, [motionPaused]);

  return null;
}
