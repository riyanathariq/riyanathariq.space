import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { SocialLinks } from "@/components/shared/social-links";
import { Card, CardContent } from "@/components/ui/card";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s build something solid"
            description="Open to collaboration on backend systems, fintech platforms, and distributed services."
          />
        </FadeIn>

        <FadeIn delay={0.08} className="mt-10">
          <Card className="border-border/70 bg-card/50 backdrop-blur">
            <CardContent className="grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-base font-medium tracking-tight break-all transition-colors hover:text-sky-300"
                >
                  {profile.email}
                </a>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Phone</p>
                <a
                  href={`tel:${profile.phone}`}
                  className="text-base font-medium tracking-tight transition-colors hover:text-sky-300"
                >
                  {profile.phone}
                </a>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="text-base font-medium tracking-tight">
                  {profile.location}
                </p>
              </div>
              <div className="sm:col-span-3">
                <SocialLinks items={profile.socials} />
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
