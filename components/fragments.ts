import { readFileSync } from "node:fs";
import { join } from "node:path";
import parse from "html-react-parser";

function renderFragment(name: string) {
  const file = join(process.cwd(), "content", `${name}.html`);
  return parse(readFileSync(file, "utf8"));
}

export const fragments = {
  topBanner: renderFragment("top-banner"),
  siteHeader: renderFragment("site-header"),
  hero: renderFragment("hero"),
  proofStrip: renderFragment("proof-strip"),
  work: renderFragment("work"),
  about: renderFragment("about"),
  process: renderFragment("process"),
  contact: renderFragment("contact"),
  siteFooter: renderFragment("site-footer"),
  toast: renderFragment("toast"),
};
