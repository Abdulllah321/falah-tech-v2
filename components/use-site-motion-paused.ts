"use client";

import { useEffect, useState } from "react";

export function useSiteMotionPaused() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const body = document.body;
    const update = () => setPaused(body.classList.contains("motion-paused"));
    update();

    const observer = new MutationObserver(update);
    observer.observe(body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  return paused;
}
