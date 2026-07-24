import type { NavItem, SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Muhammad Riyan Athariq",
  url: "https://riyanathariq.space",
  description:
    "Backend Engineer in Surabaya building scalable microservices, gRPC APIs, and cloud-native systems for fintech and high-traffic platforms.",
  locale: "en_US",
  author: "Muhammad Riyan Athariq",
  builtWith: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#resume" },
  { label: "Contact", href: "#contact" },
];
