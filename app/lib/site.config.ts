export const SITE_CONFIG = {
  name: "unsurf labs",
  /** production domain; override with NEXT_PUBLIC_SITE_URL for previews */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://unsurf.sh",
  title: "unsurf labs",
  description: "Experiments by @liam.",
  skipLabel: "Skip to content",
  pages: ["/", "/cs-movement", "/openinventory"],
} as const;
