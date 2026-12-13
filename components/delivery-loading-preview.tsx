"use client";

import { useEffect, useState, type ReactNode } from "react";
import { RotateCw } from "lucide-react";
import { Badge } from "@/kit/controls/Badge";
import { type Act } from "@/kit/act";
import { Divider } from "@/kit/parts/Divider";
import { Stage, type LookTokens } from "@/kit/stage";
import { useReducedMotion } from "@/kit/reduced-motion";
import { Bar, Text, Window } from "@/kit/window";
import { Row } from "@/kit/parts/Row";
import "./delivery-loading-preview.css";

type DeliveryPlanState = { readyRows: number };

const initialState: DeliveryPlanState = { readyRows: 0 };
const readyState: DeliveryPlanState = { readyRows: 3 };
const cursorHome = {
  wide: { x: 10, y: 220 },
  compact: { x: 8, y: 218 },
};

const deliveryRows = [
  {
    title: "Workflow discovery",
    status: "Mapped",
    tone: "accent",
    titleWidth: 132,
    statusWidth: 44,
  },
  {
    title: "System blueprint",
    status: "Scoped",
    tone: "success",
    titleWidth: 112,
    statusWidth: 42,
  },
  {
    title: "Build & validation",
    status: "Next",
    tone: "neutral",
    titleWidth: 128,
    statusWidth: 34,
  },
] as const;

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
  "--ss-row-title": "13px",
  "--ss-row-meta": "12px",
  "--ss-row-line": "18px",
} satisfies LookTokens;

async function deliveryLoadingSequence(a: Act<DeliveryPlanState>) {
  await a.wait(850);
  a.mark("resolve");
  await a.set({ readyRows: 1 });
  await a.wait(80);
  await a.set({ readyRows: 2 });
  await a.wait(60);
  await a.set({ readyRows: 3 });
  await a.wait(2200);
  a.mark("refresh");
  await a.move("refresh", { duration: 500 });
  await a.wait(140);
  await a.click("refresh");
  await a.set({ readyRows: 0 });
  await a.wait(800);
  await a.move(
    a.layout === "compact" ? cursorHome.compact : cursorHome.wide,
    { duration: 500 },
  );
}

function useSiteMotionPaused() {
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

function DeliverySkeletonSlot({
  width,
  ready,
  children,
}: {
  width: number;
  ready: boolean;
  children: ReactNode;
}) {
  return (
    <span className="deliveryLoadingSlot" data-ready={ready || undefined}>
      <Bar
        className="deliveryLoadingSkeleton"
        w={width}
        h={8}
        r={4}
        tone={2}
      />
      <span className="deliveryLoadingReal">{children}</span>
    </span>
  );
}

export function DeliveryLoadingPreview() {
  const paused = useSiteMotionPaused();
  const reducedMotion = useReducedMotion();
  const animate = !paused && !reducedMotion;

  return (
    <div className="deliveryLoadingPreview" dir="ltr" aria-hidden="true">
      <Stage<DeliveryPlanState>
        key={animate ? "playing" : "paused"}
        width={600}
        height={236}
        compact={{ below: 460, width: 280, height: 210 }}
        initial={initialState}
        poster={readyState}
        script={animate ? deliveryLoadingSequence : undefined}
        cursor={animate ? { at: cursorHome } : undefined}
        tokens={previewTokens}
        className="deliveryLoadingStage"
      >
        {(state, _rect, layout) => (
          <Window
            title="Delivery"
            className="deliveryLoadingWindow"
            body={{ className: "deliveryLoadingWindowBody" }}
            toolbar={
              <span
                className="deliveryLoadingRefresh"
              >
                <span
                  className="deliveryLoadingRefreshIcon"
                  data-target="refresh"
                  data-cursor="hand"
                >
                  <RotateCw size={13} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>Refresh</span>
              </span>
            }
          >
            <div className="deliveryLoadingRows">
              {deliveryRows.map((row, index) => {
                const ready = index < state.readyRows;

                return (
                  <div className="deliveryLoadingRowGroup" key={row.title}>
                    <Row
                      className="deliveryLoadingRow"
                      data-ready={ready || undefined}
                      pad={layout === "compact" ? 8 : 10}
                      title={
                        <DeliverySkeletonSlot
                          width={row.titleWidth}
                          ready={ready}
                        >
                          <Text>{row.title}</Text>
                        </DeliverySkeletonSlot>
                      }
                      meta={
                        <DeliverySkeletonSlot
                          width={row.statusWidth}
                          ready={ready}
                        >
                          <Badge tone={row.tone}>{row.status}</Badge>
                        </DeliverySkeletonSlot>
                      }
                    />
                    {index < deliveryRows.length - 1 && <Divider inset={10} />}
                  </div>
                );
              })}
            </div>
          </Window>
        )}
      </Stage>
    </div>
  );
}
