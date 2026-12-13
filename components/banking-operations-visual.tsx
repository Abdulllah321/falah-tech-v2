"use client";

import { useEffect, useState } from "react";
import { type LookTokens, Stage } from "@/kit/stage";
import type { Act } from "@/kit/act";
import { Window, Text } from "@/kit/window";
import { Row } from "@/kit/parts/Row";
import { Check } from "@/kit/parts/Check";
import { Badge } from "@/kit/controls/Badge";
import { Roll } from "@/kit/motion/Roll";
import "./banking-operations-visual.css";

type BankingActivityState = {
  phase: number;
  reportReady: boolean;
};

const bankingStage = {
  width: 720,
  height: 380,
  compact: { below: 560, width: 358, height: 320 },
};

const bankingTokens = {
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

const activity = [
  { title: "Gulberg branch visit", detail: "Branch review · 10:30" },
  { title: "Staff interview", detail: "Central branch · 12:15" },
  { title: "Client follow-up", detail: "North region · 14:00" },
];

async function bankingActivitySequence(a: Act<BankingActivityState>) {
  await a.wait(1800);
  await a.set({ phase: 1 });
  await a.wait(1900);
  await a.set({ phase: 2 });
  await a.wait(1900);
  await a.set({ phase: 3 });
  await a.wait(2000);
  await a.set({ reportReady: true });
  await a.wait(2400);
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

export function BankingOperationsVisual() {
  const paused = useSiteMotionPaused();
  const initial: BankingActivityState = { phase: 0, reportReady: false };
  const poster: BankingActivityState = { phase: 3, reportReady: true };

  return (
    <div className="bankingStage" aria-hidden="true">
      <Stage<BankingActivityState>
        key={paused ? "paused" : "playing"}
        {...bankingStage}
        initial={initial}
        poster={poster}
        script={paused ? undefined : bankingActivitySequence}
        play="once"
        accent="#14b8a6"
        tokens={bankingTokens}
        className="bankingStageScene"
      >
        {(state, _rect, layout) => (
          <Window
            title="Field operations"
            className="bankingWindow"
            body={{ className: "bankingWindowBody" }}
          >
            <div className="bankingDashboard">
              <div className="bankingDashboardHeader">
                <div>
                  <Text className="bankingDashboardTitle">Daily activity</Text>
                  <Text className="bankingDashboardSubtitle">
                    Branch network · Field team
                  </Text>
                </div>
                <Badge tone={state.reportReady ? "success" : "accent"} dot>
                  <Roll variant="fade">
                    {state.reportReady ? "Report ready" : "Syncing report"}
                  </Roll>
                </Badge>
              </div>

              <div className="bankingProgress">
                <div className="bankingProgressLabel">
                  <strong>
                    <Roll>{String([8, 9, 10, 12][state.phase])}</Roll>
                    <span> / 12</span>
                  </strong>
                  <Text>activities recorded</Text>
                </div>
                <div className="bankingProgressTrack" aria-hidden="true">
                  <span
                    className="bankingProgressValue"
                    style={{
                      transform: `scaleX(${[0.66, 0.75, 0.83, 1][state.phase]})`,
                    }}
                  />
                </div>
              </div>

              <div className="bankingActivityList">
                {activity.map((item, index) => {
                  const complete = index < state.phase;
                  const active =
                    index === state.phase && state.phase < activity.length;
                  const status = complete
                    ? "Recorded"
                    : active
                      ? "In progress"
                      : index === 1
                        ? "Assigned"
                        : "Due today";

                  return (
                    <Row
                      key={item.title}
                      pad={layout === "compact" ? 6 : 9}
                      lead={<Check on={complete} pending={active} size={16} />}
                      title={<Text>{item.title}</Text>}
                      subtitle={<Text>{item.detail}</Text>}
                      meta={
                        <Badge
                          tone={
                            complete ? "success" : active ? "accent" : "neutral"
                          }
                        >
                          <Roll variant="fade">{status}</Roll>
                        </Badge>
                      }
                    />
                  );
                })}
              </div>
            </div>
          </Window>
        )}
      </Stage>
    </div>
  );
}
