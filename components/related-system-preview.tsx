"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { type LookTokens, Stage } from "@/kit/stage";
import { Badge } from "@/kit/controls/Badge";
import { Row } from "@/kit/parts/Row";
import { Text, Window } from "@/kit/window";
import "./related-system-preview.css";

const previewTokens = {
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

function usePictureWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(340);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const measure = () =>
      setWidth(Math.max(1, Math.round(node.getBoundingClientRect().width)));
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}

export function RelatedSystemPreview() {
  const [picture, width] = usePictureWidth();

  return (
    <div ref={picture} className="relatedSystemPreview" aria-hidden="true">
      <Stage
        width={width}
        height={220}
        compact={{ below: 360, width: 280, height: 170 }}
        tokens={previewTokens}
        className="relatedSystemPreviewStage"
      >
        {(_state, _rect, layout) => {
          const workflows =
            layout === "compact"
              ? ["Workflow automation", "Roles and permissions"]
              : [
                  "Workflow automation",
                  "Roles and permissions",
                  "Dashboards and sync",
                ];

          return (
            <Window
              title="System setup"
              className={`relatedSystemPreviewWindow${layout === "compact" ? " relatedSystemPreviewWindowCompact" : ""}`}
              body={{ className: "relatedSystemPreviewBody" }}
            >
              <div className="relatedSystemPreviewSummary">
                <Text>Selected workflows</Text>
                <Badge tone="accent">In scope</Badge>
              </div>
              <div className="relatedSystemPreviewRows">
                {workflows.map((workflow) => (
                  <Row
                    key={workflow}
                    pad={layout === "compact" ? 3 : 6}
                    title={<Text>{workflow}</Text>}
                  />
                ))}
              </div>
            </Window>
          );
        }}
      </Stage>
    </div>
  );
}
