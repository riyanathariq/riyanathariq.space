import { education } from "@/data/experience";
import { profile } from "@/data/profile";
import { seo } from "@/data/seo";
import { siteConfig } from "@/data/site";

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: seo.primaryName,
    alternateName: [...seo.alternateNames],
    givenName: "Riyan",
    additionalName: "Muhammad",
    familyName: "Athariq",
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    jobTitle: profile.title,
    description: seo.description,
    email: profile.email,
    telephone: profile.phone,
    nationality: "Indonesian",
    homeLocation: {
      "@type": "Place",
      name: profile.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surabaya",
        addressCountry: "ID",
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surabaya",
      addressCountry: "ID",
    },
    worksFor: {
      "@type": "Organization",
      name: profile.company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Malang",
        addressCountry: "ID",
      },
    },
    knowsAbout: [
      "Backend Engineering",
      "Golang",
      "Microservices",
      "gRPC",
      "Distributed Systems",
      "Fintech",
      "Cloud Infrastructure",
      "Google Cloud Platform",
    ],
    knowsLanguage: ["id", "en"],
    sameAs: [
      ...profile.socials
        .filter((s) => s.platform !== "email")
        .map((s) => s.href),
      siteConfig.url,
      "https://riyanathariq.space",
    ],
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: "riyanathariq.space",
    alternateName: [
      seo.primaryName,
      seo.shortName,
      seo.handle,
      "Riyan Athariq Website",
    ],
    url: siteConfig.url,
    description: seo.description,
    inLanguage: "en",
    publisher: {
      "@id": `${siteConfig.url}/#person`,
    },
    author: {
      "@id": `${siteConfig.url}/#person`,
    },
  };
}

export function buildProfilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteConfig.url}/#profilepage`,
    url: siteConfig.url,
    name: seo.title,
    description: seo.description,
    inLanguage: "en",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    mainEntity: {
      "@id": `${siteConfig.url}/#person`,
    },
    about: {
      "@id": `${siteConfig.url}/#person`,
    },
  };
}

export function buildJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonJsonLd(),
      buildWebsiteJsonLd(),
      buildProfilePageJsonLd(),
    ],
  };
}
