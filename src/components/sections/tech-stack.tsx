import { FadeIn } from "@/components/shared/fade-in";
import { SectionHeading } from "@/components/shared/section-heading";
import { TechCard } from "@/components/shared/tech-card";
import { techStack } from "@/data/tech-stack";

export function TechStackSection() {
  return (
    <section id="stack" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <FadeIn>
          <SectionHeading
            eyebrow="Tech Stack"
            title="Tools I use to ship production systems"
            description="A curated stack focused on performance, scalability, and developer experience — from languages and frameworks to infrastructure and observability."
          />
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {techStack.map((category, index) => (
            <TechCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
