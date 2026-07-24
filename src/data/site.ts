import type { NavItem, SiteConfig } from "@/types";

import { seo } from "@/data/seo";

export const siteConfig: SiteConfig = {
  name: seo.primaryName,
  url: "https://riyanathariq.space",
  description: seo.description,
  locale: "en_US",
  author: seo.primaryName,
  builtWith: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
