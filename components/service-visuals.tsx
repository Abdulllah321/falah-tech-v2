"use client";

import { useEffect, useState } from "react";
import { type LookTokens, Stage } from "../kit/stage";
import type { Act } from "../kit/act";
import { Bar, Window, Text } from "../kit/window";
import { Check } from "../kit/parts/Check";
import { Row } from "../kit/parts/Row";
import { Badge } from "../kit/controls/Badge";
import { Tabs } from "../kit/controls/Tabs";
import { Roll } from "../kit/motion/Roll";
import type { ServiceVisualKind } from "@/data/landing-pages";
import "./service-visuals.css";

type WorkflowState = { phase: number };
type AdaptationState = {
  industry: number;
  configured: boolean;
  ready: boolean;
};
type EngineeringState = { completed: number };
type VisualPresentation = "card" | "detail";

const cardStage = {
  width: 360,
  height: 190,
  compact: { below: 360, width: 320, height: 190 },
};

const detailStage = {
  width: 720,
  height: 380,
  compact: { below: 560, width: 358, height: 320 },
};

const lightTokens = {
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

const darkTokens = {
  "--ss-font": "Inter, sans-serif",
  "--ss-canvas": "#163a3f",
  "--ss-surface": "#1a444a",
  "--ss-chrome": "#12343a",
  "--ss-line": "rgba(255, 255, 255, 0.1)",
  "--ss-line-faint": "rgba(255, 255, 255, 0.07)",
  "--ss-text": "#adc3bf",
  "--ss-text-strong": "#f2fbf9",
  "--ss-text-faint": "#8ca9a4",
  "--ss-accent": "#2dd4bf",
  "--ss-accent-soft": "rgba(45, 212, 191, 0.16)",
  "--ss-accent-text": "#8ff0e3",
  "--ss-ink-1": "rgba(45, 212, 191, 0.16)",
  "--ss-radius-window": "15px",
  "--ss-radius-lg": "10px",
} satisfies LookTokens;

async function workflowSequence(a: Act<WorkflowState>) {
  await a.wait(900);
  await a.set({ phase: 1 });
  await a.wait(750);
  await a.set({ phase: 2 });
}

async function workflowDetailSequence(a: Act<WorkflowState>) {
  await a.wait(2500);
  await a.set({ phase: 1 });
  await a.wait(2500);
  await a.set({ phase: 2 });
  await a.wait(2500);
  await a.set({ phase: 3 });
  await a.wait(3000);
  await a.set({ phase: 0 });
}

async function adaptationSequence(a: Act<AdaptationState>) {
  await a.wait(1200);
  await a.set({ industry: 1 });
}

async function adaptationDetailSequence(a: Act<AdaptationState>) {
  await a.wait(2500);
  await a.set({ industry: 1 });
  await a.wait(2500);
  await a.set({ configured: true });
  await a.wait(2500);
  await a.set({ ready: true });
  await a.wait(2500);
}

async function engineeringSequence(a: Act<EngineeringState>) {
  await a.wait(700);
  await a.set({ completed: 1 });
  await a.wait(650);
  await a.set({ completed: 2 });
  await a.wait(650);
  await a.set({ completed: 3 });
}

async function engineeringDetailSequence(a: Act<EngineeringState>) {
  await a.wait(2500);
  await a.set({ completed: 1 });
  await a.wait(2500);
  await a.set({ completed: 2 });
  await a.wait(2500);
  await a.set({ completed: 3 });
  await a.wait(2500);
  await a.set({ completed: 4 });
  await a.wait(2500);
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

function WorkflowVisual({
  presentation,
}: {
  presentation: VisualPresentation;
}) {
  const paused = useSiteMotionPaused();
  const initial: WorkflowState = { phase: 0 };
  const poster: WorkflowState = { phase: 3 };
  const detail = presentation === "detail";
  const rows = [
    { title: "Approval workflow" },
    { title: "Dashboard sync" },
    { title: "Supplier intake" },
    ...(detail ? [{ title: "Exception queue" }] : []),
  ];
  const stageSize = detail ? detailStage : cardStage;

  return (
    <Stage<WorkflowState>
      key={paused ? "paused" : "playing"}
      {...stageSize}
      fill={detail}
      initial={initial}
      poster={poster}
      script={
        paused
          ? undefined
          : detail
            ? workflowDetailSequence
            : workflowSequence
      }
      play={detail ? "loop" : "once"}
      accent="#14b8a6"
      tokens={lightTokens}
      className={`ssv-stage${detail ? " ssv-stage--detail" : ""}`}
    >
      {(state, _rect, layout) => (
        <Window
          title="Operations"
          className="ssv-window"
          body={{ className: "ssv-window-body" }}
        >
          <div className={`ssv-panel${detail ? " ssv-panel--detail" : ""}`}>
            {!detail && <Text className="ssv-heading">Workflow overview</Text>}
            <div className="ssv-list">
              {(detail ? rows : rows.slice(0, 2)).map((row, index) => {
                const status = [
                  state.phase > 0 ? "Ready" : "Review",
                  state.phase > 1 ? "Updated" : "Waiting",
                  state.phase > 2 ? "Live" : "Queued",
                  state.phase > 2 ? "Watching" : "Queued",
                ][index];
                const tone = [
                  state.phase > 0 ? "success" : "accent",
                  state.phase > 1 ? "success" : "neutral",
                  state.phase > 2 ? "success" : "neutral",
                  state.phase > 2 ? "success" : "neutral",
                ][index] as "accent" | "neutral" | "success";

                return (
                  <Row
                    key={row.title}
                    pad={detail ? 12 : 6}
                    title={<Text>{row.title}</Text>}
                    meta={
                      <Badge tone={tone}>
                        <Roll variant="fade">{status}</Roll>
                      </Badge>
                    }
                  />
                );
              })}
              {detail &&
                (layout === "compact" ? [190, 154] : [190, 154, 118]).map((width, index) => (
                  <Row
                    key={`placeholder-${index}`}
                    pad={layout === "compact" ? 10 : 12}
                    title={<Bar w={width} tone={index === 0 ? 3 : 2} />}
                    meta={<Bar w={44} h={18} r={9} tone={1} />}
                  />
                ))}
            </div>
          </div>
        </Window>
      )}
    </Stage>
  );
}

const industryModules = [
  ["Point of sale", "Stock workflows", "Sales reports"],
  ["Member records", "Renewals", "Activity reports"],
];

function AdaptationVisual({
  presentation,
}: {
  presentation: VisualPresentation;
}) {
  const paused = useSiteMotionPaused();
  const initial: AdaptationState = {
    industry: 0,
    configured: false,
    ready: false,
  };
  const poster: AdaptationState = {
    industry: 1,
    configured: true,
    ready: true,
  };
  const detail = presentation === "detail";
  const stageSize = detail ? detailStage : cardStage;

  return (
    <Stage<AdaptationState>
      key={paused ? "paused" : "playing"}
      {...stageSize}
      fill={detail}
      initial={initial}
      poster={poster}
      script={
        paused
          ? undefined
          : detail
            ? adaptationDetailSequence
            : adaptationSequence
      }
      play="once"
      accent="#14b8a6"
      tokens={lightTokens}
      className={`ssv-stage${detail ? " ssv-stage--detail" : ""}`}
    >
      {(state, _rect, layout) => (
        <Window
          title="System setup"
          className="ssv-window"
          body={{ className: "ssv-window-body" }}
        >
          <div className={`ssv-panel${detail ? " ssv-panel--detail" : ""}`}>
            <div className={detail ? "ssv-moduleHead" : undefined}>
              <Tabs
                items={["Retail", "Membership"]}
                value={state.industry}
                className="ssv-tabs"
              />
              {detail && (
                <Badge
                  tone={
                    state.ready
                      ? "success"
                      : state.configured
                        ? "accent"
                        : "neutral"
                  }
                >
                  <Roll variant="fade">
                    {state.ready
                      ? "Ready"
                      : state.configured
                        ? "Configured"
                        : "Draft"}
                  </Roll>
                </Badge>
              )}
            </div>
            <div className="ssv-list ssv-modules">
              {industryModules[state.industry].map((module, index) => (
                <Row
                  key={index}
                  pad={detail ? (layout === "compact" ? 10 : 12) : 5}
                  title={<Roll delay={index * 70} variant="fade">{module}</Roll>}
                  selected={index === 0}
                >
                  <Check on size={14} />
                </Row>
              ))}
              {detail && (
                <Row
                  key="access-controls"
                  pad={layout === "compact" ? 10 : 12}
                  title={<Text>Access controls</Text>}
                  selected
                >
                  <Check on size={14} />
                </Row>
              )}
              {detail &&
                (layout === "compact" ? [176, 142] : [176, 142, 108]).map((width, index) => (
                  <Row
                    key={`placeholder-${index}`}
                    pad={layout === "compact" ? 10 : 12}
                    title={<Bar w={width} tone={index === 0 ? 3 : 2} />}
                    meta={<Bar w={44} h={18} r={9} tone={1} />}
                  />
                ))}
            </div>
          </div>
        </Window>
      )}
    </Stage>
  );
}

function EngineeringVisual({
  presentation,
}: {
  presentation: VisualPresentation;
}) {
  const paused = useSiteMotionPaused();
  const initial: EngineeringState = { completed: 0 };
  const detail = presentation === "detail";
  const steps = detail
    ? ["Architecture", "Development", "Quality assurance", "Deployment"]
    : ["Architecture", "Development", "Deployment"];
  const poster: EngineeringState = { completed: steps.length };
  const stageSize = detail ? detailStage : cardStage;

  return (
    <Stage<EngineeringState>
      key={paused ? "paused" : "playing"}
      {...stageSize}
      fill={detail}
      initial={initial}
      poster={poster}
      script={
        paused
          ? undefined
          : detail
            ? engineeringDetailSequence
            : engineeringSequence
      }
      play="once"
      accent="#2dd4bf"
      theme="dark"
      tokens={darkTokens}
      className={`ssv-stage${detail ? " ssv-stage--detail" : ""}`}
    >
      {(state, _rect, layout) => (
        <Window
          title="Delivery plan"
          className="ssv-window"
          body={{ className: "ssv-window-body" }}
        >
          <div className={`ssv-panel${detail ? " ssv-panel--detail" : ""}`}>
            {!detail && <Text className="ssv-heading">Product engineering</Text>}
            <div className="ssv-list">
              {steps.map((step, index) => {
                const complete = index < state.completed;
                const active = index === state.completed && state.completed < steps.length;
                const status = complete ? "Ready" : active ? "In progress" : "Next";

                return (
                  <Row
                    key={step}
                    pad={detail ? (layout === "compact" ? 10 : 12) : 5}
                    title={<Text>{step}</Text>}
                    meta={
                      <Badge tone={complete ? "success" : active ? "accent" : "neutral"}>
                        <Roll delay={index * 70} variant="fade">{status}</Roll>
                      </Badge>
                    }
                    lead={<Check on={complete} pending={active} size={14} />}
                  />
                );
              })}
              {detail &&
                (layout === "compact" ? [184, 150] : [184, 150, 116]).map((width, index) => (
                  <Row
                    key={`placeholder-${index}`}
                    pad={layout === "compact" ? 10 : 12}
                    title={<Bar w={width} tone={index === 0 ? 3 : 2} />}
                    meta={<Bar w={44} h={18} r={9} tone={1} />}
                  />
                ))}
            </div>
          </div>
        </Window>
      )}
    </Stage>
  );
}

export function ServiceVisual({
  kind,
  presentation = "card",
}: {
  kind: ServiceVisualKind;
  presentation?: VisualPresentation;
}) {
  return (
    <div
      className={`serviceVisual${presentation === "detail" ? " serviceVisual--detail" : ""}`}
      aria-hidden="true"
    >
      {kind === "workflow" && <WorkflowVisual presentation={presentation} />}
      {kind === "adaptation" && <AdaptationVisual presentation={presentation} />}
      {kind === "engineering" && <EngineeringVisual presentation={presentation} />}
    </div>
  );
}
