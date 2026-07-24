import Link from "next/link";

import { SocialLinks } from "@/components/shared/social-links";
import { Separator } from "@/components/ui/separator";
import { navItems, siteConfig } from "@/data/site";
import { profile } from "@/data/profile";
import { services } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-card font-mono text-xs font-semibold">
              RA
            </span>
            <span className="text-sm font-medium tracking-tight">
              {siteConfig.name}
            </span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Official website of Muhammad Riyan Athariq (Riyan Athariq /
            riyanathariq) — personal engineering ecosystem for portfolio, tools,
            and future products.
          </p>
          <SocialLinks items={profile.socials} size="sm" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Quick Links
          </p>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
            Ecosystem
          </p>
          <ul className="space-y-2">
            {services.map((service) => (
              <li key={service.id}>
                <Link
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Separator />

      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {year} {siteConfig.author} (Riyan · riyanathariq · riyanathrq). All
          rights reserved.
        </p>
        <p className="text-pretty">
          Built with {siteConfig.builtWith.join(" · ")}
        </p>
      </div>
    </footer>
  );
}
