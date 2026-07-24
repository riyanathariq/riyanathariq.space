import type { Profile } from "@/types";

export const profile: Profile = {
  name: "Muhammad Riyan Athariq",
  title: "Backend Engineer",
  tagline:
    "I design and develop scalable backend services for fintech and high-traffic digital platforms — microservices, gRPC, and cloud-native systems on GCP.",
  summary:
    "Backend Engineer experienced in designing and developing scalable backend services for fintech and high-traffic digital platforms. Skilled in Golang, microservices architecture, gRPC, and cloud-native infrastructure on GCP, with strong exposure to secure transaction systems, distributed services, and production reliability. Experienced in building maintainable APIs, optimizing service performance, and implementing observability and automated testing practices in Agile engineering environments.",
  role: "Backend Engineer",
  company: "VocaGame",
  yearsOfExperience: "4+ years",
  education: "Diploma of Information System",
  educationDetail: "Universitas Brawijaya · GPA 3.69/4.00",
  location: "Surabaya, Indonesia",
  phone: "+6282189606058",
  languages: ["Indonesian", "English"],
  email: "riiyanathrq@gmail.com",
  cvUrl: "/cv.pdf",
  focus: "Fintech · Microservices · gRPC · Cloud",
  socials: [
    {
      platform: "github",
      label: "GitHub",
      href: "https://github.com/riyanathariq",
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-riyan-athariq/",
    },
    {
      platform: "email",
      label: "Email",
      // Anchor instead of mailto — Cloudflare email obfuscation breaks mailto crawls
      href: "#contact",
    },
  ],
};
