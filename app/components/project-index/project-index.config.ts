import type { Project } from "./project-index.types";

export const PROJECTS = [
  { name: "featherdaw", picture: "/projects/featherdaw.webp", blurb: "Open-source, pattern-based desktop DAW", href: "https://featherdaw.unsurf.sh/" },
  { name: "cs-movement", picture: "/projects/cs-movement.webp", blurb: "Source-engine movement physics library", href: "https://cs-movement.unsurf.sh/" },
  { name: "openinventory", picture: "/projects/openinventory.webp", blurb: "Desktop app for your CS2 inventory", href: "https://openinventory.unsurf.sh/" },
] as const satisfies readonly Project[];

export const PROJECT_INDEX_CONFIG = {
  sectionId: "work",
  heading: "Projects",
  externalHint: "opens in a new tab",
} as const;
