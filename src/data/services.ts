import type { Service } from "@/types";

/**
 * Ecosystem services rendered on the homepage.
 * Add new subdomain products here — UI cards scale automatically.
 */
export const services: Service[] = [
  {
    id: "website-health-score-ai",
    name: "Website Health Score AI",
    subdomain: "web-score.riyanathariq.space",
    url: "https://web-score.riyanathariq.space",
    description:
      "AI-powered website analysis tool — paste any URL for health scores, tech detection, architecture estimation, and actionable recommendations.",
    cta: "Open App",
    icon: "health",
    status: "live",
    accent: "from-sky-500/20 via-transparent to-transparent",
  },
  {
    id: "tools",
    name: "Tools",
    subdomain: "tools.riyanathariq.space",
    url: "https://tools.riyanathariq.space",
    description:
      "A collection of developer tools, utilities, and web applications that I build and maintain.",
    cta: "Open Tools",
    icon: "tools",
    status: "coming-soon",
    accent: "from-emerald-500/20 via-transparent to-transparent",
  },
];
