"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { INTRO_MODAL_STATE_EVENT } from "@/components/intro-video-lightbox";
import { getPageGreeting } from "@/lib/assistant-client";
import "./ai-concierge.css";

// Lazy-load the interactive chat drawer ONLY when opened (protects Lighthouse performance)
const AiConciergeDrawer = dynamic(
  () => import("@/components/ai-concierge-drawer"),
  { ssr: false },
);

const OPEN_STATE_KEY = "falah-ai-open-v1";

export function AiConciergeOrb() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [hiddenByVideo, setHiddenByVideo] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissedPaths, setDismissedPaths] = useState<Record<string, boolean>>(
    {},
  );

  const greeting = useMemo(() => getPageGreeting(pathname), [pathname]);

  const persistOpen = (value: boolean) => {
    try {
      window.sessionStorage.setItem(OPEN_STATE_KEY, value ? "1" : "0");
    } catch {
      // storage unavailable (private mode) — ignore
    }
  };

  // Restore the open drawer after refresh / full page navigation
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(OPEN_STATE_KEY) === "1") {
        setHasOpened(true);
        setOpen(true);
      }
    } catch {
      // ignore
    }
  }, []);

  // Hide cleanly while IntroVideoLightbox is playing
  useEffect(() => {
    const onModalState = (e: Event) => {
      const isOpen = Boolean(
        (e as CustomEvent<{ open?: boolean }>).detail?.open,
      );
      setHiddenByVideo(isOpen);
      if (isOpen) {
        setOpen(false);
        persistOpen(false);
      }
    };
    window.addEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
    return () =>
      window.removeEventListener(INTRO_MODAL_STATE_EVENT, onModalState);
  }, []);

  // Show contextual page-aware greeting once visitor scrolls or settles on page
  useEffect(() => {
    if (open || hiddenByVideo || dismissedPaths[pathname]) {
      setShowGreeting(false);
      return;
    }
    const show = () => setShowGreeting(true);
    const timer = window.setTimeout(show, 5500);
    const onScroll = () => {
      if (window.scrollY > 140) {
        window.clearTimeout(timer);
        show();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [dismissedPaths, hiddenByVideo, open, pathname]);

  const openDrawer = () => {
    setShowGreeting(false);
    setHasOpened(true);
    setOpen(true);
    persistOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
    persistOpen(false);
  };

  const dismissGreeting = () => {
    setShowGreeting(false);
    setDismissedPaths((prev) => ({ ...prev, [pathname]: true }));
  };

  return (
    <div
      className={`aiRoot${hiddenByVideo ? " isHidden" : ""}`}
      aria-hidden={hiddenByVideo || undefined}
    >
      {hasOpened && (
        <AiConciergeDrawer
          pathname={pathname}
          isOpen={open}
          onClose={closeDrawer}
        />
      )}

      {!open && showGreeting && (
        <div className="aiGreeting" role="status" aria-live="polite">
          <button
            type="button"
            className="aiGreetingBody"
            onClick={openDrawer}
          >
            <span className="aiGreetingKicker">
              <i aria-hidden="true" />
              {greeting.bubbleTitle}
            </span>
            <p>{greeting.bubbleBody}</p>
          </button>
          <button
            type="button"
            className="aiGreetingClose"
            onClick={dismissGreeting}
            aria-label="Dismiss tip"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`aiOrbBtn${open ? " isOpen" : ""}`}
        onClick={() => (open ? closeDrawer() : openDrawer())}
        aria-expanded={open}
        aria-label={open ? "Close Falah AI" : undefined}
      >
        <span className="aiOrbVisual" aria-hidden="true">
          {!open && <span className="aiOrbPulse" />}
          <span className="aiOrbCore">
            <span className="aiOrbLiquidA" />
            <span className="aiOrbLiquidB" />
            <span className="aiOrbGlass" />
            <span className="aiOrbGlyph">
              {open ? <X size={18} /> : <Sparkles size={18} />}
            </span>
          </span>
        </span>
        {!open && (
          <span className="aiOrbLabel">
            <strong>Ask Falah AI</strong>
            <span>English · Roman Urdu</span>
          </span>
        )}
      </button>
    </div>
  );
}
