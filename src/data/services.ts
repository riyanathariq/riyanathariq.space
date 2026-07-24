import type { Service } from "@/types";

/**
 * Ecosystem services rendered on the homepage.
 * Add new subdomain products here — UI cards scale automatically.
 */
export const services: Service[] = [
  {
    id: "portfolio",
    name: "Portfolio",
    subdomain: "portfolio.riyanathariq.space",
    url: "https://portfolio.riyanathariq.space",
    description:
      "Professional portfolio showcasing my experience, projects, and engineering journey.",
    cta: "Explore",
    icon: "portfolio",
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
    status: "live",
    accent: "from-emerald-500/20 via-transparent to-transparent",
  },
];
