import type { Project } from "./project-index.types";

export const PROJECTS = [
  { name: "dotship", blurb: "CLI dotfile manager", href: "https://www.npmjs.com/package/dotship", external: true },
  { name: "gauntlet", blurb: "Browser course that tests AI agents", href: "https://gauntlet.unsurf.sh/", external: true },
  { name: "featherdaw", blurb: "Open-source, pattern-based desktop DAW", href: "https://featherdaw.unsurf.sh/", external: true },
  { name: "cs-movement", blurb: "Source-engine movement physics library", href: "/cs-movement", external: false },
  { name: "openinventory", blurb: "Self-hosted CS2 inventory tracker", href: "/openinventory", external: false },
] as const satisfies readonly Project[];

export const PROJECT_INDEX_CONFIG = {
  sectionId: "work",
  heading: "Projects",
  listLabel: "Projects",
  staggerMs: 80,
  externalHint: "opens in a new tab",
} as const;
