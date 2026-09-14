export type PreviewOption = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  recommended?: boolean;
};

export const SPACE_PREVIEW_OPTIONS: PreviewOption[] = [
  {
    id: "systems-editorial",
    name: "Systems Editorial",
    tagline: "Recommended — typography + system diagrams",
    description:
      "Calm editorial dark base with infrastructure diagrams. Strong hiring clarity and engineering signal.",
    href: "/preview/systems-editorial",
    recommended: true,
  },
  {
    id: "digital-lab",
    name: "Digital Engineering Lab",
    tagline: "Ecosystem as a lab bench",
    description:
      "Products and stack feel like instruments on a bench. More playful, still serious.",
    href: "/preview/digital-lab",
  },
  {
    id: "technical-editorial",
    name: "Technical Editorial",
    tagline: "Magazine-minimal, type-first",
    description:
      "Almost no chrome. Huge type, hairline rules, long-form proof. Lowest risk, highest clarity.",
    href: "/preview/technical-editorial",
  },
  {
    id: "personal-os",
    name: "Personal OS",
    tagline: "Boot → desktop · expandable bar · dock",
    description:
      "Startup sequence, expandable control-center menu bar, spring windows, magnifying dock, ⌘K palette.",
    href: "/preview/personal-os",
  },
];
