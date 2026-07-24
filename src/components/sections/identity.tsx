import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { seo } from "@/data/seo";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";

export function IdentitySection() {
  return (
    <section id="identity" className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Identity"
            title={`About ${seo.primaryName}`}
            description={`${seo.primaryName}, also known as ${seo.shortName}, Riyan, riyanathariq, and riyanathrq, is a Backend Engineer based in ${profile.location}. This website — ${siteConfig.url.replace("https://", "")} — is the official personal site for his portfolio, tools, and engineering work.`}
          />
        </FadeIn>

        <FadeIn delay={0.06} className="mt-8">
          <Card className="border-border/70 bg-card/40 backdrop-blur">
            <CardContent className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
              <div>
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Full name
                </p>
                <p className="mt-1 text-sm font-medium">{seo.primaryName}</p>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Also known as
                </p>
                <p className="mt-1 text-sm font-medium">
                  Riyan Athariq · Riyan · riyanathariq · riyanathrq
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Profession
                </p>
                <p className="mt-1 text-sm font-medium">
                  {profile.title} at {profile.company}
                </p>
              </div>
              <div>
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Official website
                </p>
                <p className="mt-1 text-sm font-medium">riyanathariq.space</p>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
