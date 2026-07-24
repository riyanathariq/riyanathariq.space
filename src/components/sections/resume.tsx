"use client";

import { Download, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { experiences } from "@/data/experience";
import { profile } from "@/data/profile";
import { services } from "@/data/services";

export function ResumeSection() {
  const featured = services.find((s) => s.id === "website-health-score-ai");

  return (
    <section id="resume" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Experience"
            title="Professional journey"
            description="Roles focused on scalable backend services, secure workflows, and production reliability. Download the full CV for the complete document."
          />
        </FadeIn>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_0.9fr]">
          <div className="space-y-4">
            {experiences.map((job, index) => (
              <FadeIn key={job.id} delay={index * 0.05}>
                <Card className="border-border/70 bg-card/50 backdrop-blur">
                  <CardContent className="space-y-4 p-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold tracking-tight">
                          {job.role}
                        </p>
                        <p className="text-sm text-sky-200/90">
                          {job.company}
                          <span className="text-muted-foreground">
                            {" "}
                            · {job.location}
                          </span>
                        </p>
                      </div>
                      <p className="shrink-0 font-mono text-xs text-muted-foreground">
                        {job.period}
                      </p>
                    </div>
                    <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                      {job.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground/50" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.08}>
            <Card className="h-fit border-border/70 bg-card/50 backdrop-blur lg:sticky lg:top-24">
              <CardContent className="space-y-6 p-6">
                <div>
                  <p className="text-2xl font-semibold tracking-tight">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    {profile.title} · {profile.company}
                  </p>
                </div>

                <dl className="grid gap-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Experience</dt>
                    <dd className="font-medium">{profile.yearsOfExperience}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Location</dt>
                    <dd className="font-medium">{profile.location}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Education</dt>
                    <dd className="font-medium">{profile.education}</dd>
                    <dd className="text-muted-foreground">
                      {profile.educationDetail}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Focus</dt>
                    <dd className="font-medium">{profile.focus}</dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2">
                  <Button
                    className="w-full"
                    render={<Link href={profile.cvUrl} target="_blank" />}
                  >
                    <Download />
                    Download CV
                  </Button>
                  {featured ? (
                    <Button
                      variant="outline"
                      className="w-full"
                      render={
                        <Link
                          href={featured.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      View Health Score AI
                      <ArrowUpRight />
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
