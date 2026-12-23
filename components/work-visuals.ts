import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import parse from "html-react-parser";

type WorkVisualEntry = {
  theme: "dark" | "yellow" | "blue" | "peach" | "mint" | "light";
  node: ReactNode;
};

function loadWorkVisuals(): Record<string, WorkVisualEntry> {
  const html = readFileSync(join(process.cwd(), "content", "work.html"), "utf8");
  const articles = html.match(/<article\b[\s\S]*?<\/article>/g) ?? [];
  const visuals: Record<string, WorkVisualEntry> = {};

  for (const article of articles) {
    const slugMatch = article.match(/href="\/work\/([^"]+)"/);
    const visualMatch = article.match(
      /<div class="visual"[^>]*>([\s\S]*?)<\/div>\s*<div class="cardCopy">/,
    );
    if (!slugMatch || !visualMatch) continue;

    const classMatch = article.match(/<article\s+class="([^"]+)"/);
    const classes = classMatch?.[1]?.split(/\s+/) ?? [];
    const theme = classes.includes("dark")
      ? "dark"
      : classes.includes("yellow")
        ? "yellow"
        : classes.includes("blue")
          ? "blue"
          : classes.includes("peach")
            ? "peach"
            : classes.includes("mint")
              ? "mint"
              : "light";

    visuals[slugMatch[1]] = {
      theme,
      node: parse(visualMatch[1]),
    };
  }

  return visuals;
}

export const workVisuals = loadWorkVisuals();
