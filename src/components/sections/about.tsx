import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { education } from "@/data/experience";
import { profile } from "@/data/profile";

const facts = [
  { label: "Current Role", value: `${profile.role} · ${profile.company}` },
  { label: "Experience", value: profile.yearsOfExperience },
  {
    label: "Education",
    value: `${education.degree}`,
  },
  { label: "Location", value: profile.location },
  { label: "Languages", value: profile.languages.join(" · ") },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="About"
            title="Backend systems for products that need to scale"
            description={profile.summary}
          />
        </FadeIn>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {facts.map((fact, index) => (
            <FadeIn key={fact.label} delay={index * 0.05}>
              <Card className="h-full border-border/70 bg-card/50 backdrop-blur">
                <CardContent className="space-y-2 p-5">
                  <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    {fact.label}
                  </p>
                  <p className="text-sm font-medium leading-snug">{fact.value}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1} className="mt-4">
          <Card className="border-border/70 bg-card/40 backdrop-blur">
            <CardContent className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Education
                </p>
                <p className="mt-1 text-sm font-medium">
                  {education.degree} · {education.school}
                </p>
              </div>
              <div className="text-sm text-muted-foreground sm:text-right">
                <p>
                  {education.location} · {education.period}
                </p>
                {education.gpa ? <p>GPA {education.gpa}</p> : null}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </section>
  );
}
