import type { Education, Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "vocagame",
    company: "VocaGame",
    location: "Surabaya, Indonesia",
    role: "Backend Engineer",
    period: "July 2025 – Present",
    highlights: [
      "Designed and developed scalable backend services using Golang and Node.js (TypeScript) within a microservices architecture.",
      "Implemented gRPC-based interservice communication to improve system reliability and maintainability.",
      "Engineered a creator donation platform covering authentication, transaction workflows, and fund distribution with real-time handling.",
      "Integrated multiple payment gateways to support secure and reliable payment processing.",
      "Optimized relational database schemas and queries to improve performance and scalability.",
      "Built an internal payment gateway to centralize payment orchestration, settlement, and reconciliation across company's products.",
    ],
  },
  {
    id: "privy",
    company: "PT Privy Identitas Digital",
    location: "Yogyakarta, Indonesia",
    role: "Backend Engineer",
    period: "May 2022 – May 2025",
    highlights: [
      "Developed and maintained Golang backend services for secure digital identity verification and authentication workflows.",
      "Built and maintained gRPC-based interservice communication within a microservices ecosystem.",
      "Automated integration and regression testing using pytest-bdd and Selenium.",
      "Utilized Datadog for monitoring, logging, and observability to support production reliability.",
      "Collaborated with cross-functional teams in Agile environments to deliver secure, maintainable solutions.",
    ],
  },
  {
    id: "kompas",
    company: "Kompas Gramedia",
    location: "Jakarta, Indonesia",
    role: "Web Developer Intern (Kampus Merdeka)",
    period: "Aug 2021 – Feb 2022",
    highlights: [
      "Developed and maintained WordPress-based websites for digital content initiatives.",
      "Built virtual exhibition websites and interactive web pages for online campaigns.",
      "Automated article publishing workflows to improve content management efficiency.",
    ],
  },
  {
    id: "angkasa-pura",
    company: "Angkasa Pura Airports",
    location: "Surabaya, Indonesia",
    role: "IT Staff Intern",
    period: "Jan 2017 – Mar 2017",
    highlights: [
      "Assisted in monitoring and maintaining internal Wi-Fi and network connectivity systems.",
      "Supported troubleshooting for network and technical issues to ensure stable performance.",
    ],
  },
];

export const education: Education = {
  school: "Universitas Brawijaya",
  degree: "Diploma of Information System",
  location: "Malang, Indonesia",
  period: "2019 – 2022",
  gpa: "3.69/4.00",
};
