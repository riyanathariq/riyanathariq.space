import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { HeroSection } from "@/components/sections/hero";
import { IdentitySection } from "@/components/sections/identity";
import { ResumeSection } from "@/components/sections/resume";
import { ServicesSection } from "@/components/sections/services";
import { TechStackSection } from "@/components/sections/tech-stack";
import { buildJsonLdGraph } from "@/lib/json-ld";

export default function HomePage() {
  const jsonLd = buildJsonLdGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="sr-only">
        Muhammad Riyan Athariq — also known as Riyan Athariq, Riyan,
        riyanathariq, and riyanathrq — Backend Engineer
      </h1>
      <HeroSection />
      <IdentitySection />
      <AboutSection />
      <TechStackSection />
      <ServicesSection />
      <ResumeSection />
      <ContactSection />
    </>
  );
}
