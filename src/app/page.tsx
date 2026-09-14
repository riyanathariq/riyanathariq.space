import { PersonalOsView } from "@/components/personal-os/personal-os-view";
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
      <PersonalOsView />
    </>
  );
}
