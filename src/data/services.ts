import type { Service } from "@/types";

/**
 * Ecosystem services rendered on the homepage.
 * Add new subdomain products here — UI cards scale automatically.
 */
export const services: Service[] = [
  {
    id: "website-health-score-ai",
    name: "Website Health Score AI",
    subdomain: "github.com/riyanathariq/website-health-score-ai",
    url: "https://github.com/riyanathariq/website-health-score-ai",
    description:
      "AI-powered website analysis tool — paste any URL for health scores, tech detection, architecture estimation, and actionable recommendations.",
    cta: "View on GitHub",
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
